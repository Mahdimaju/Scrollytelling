"use client";

import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { MountainMesh } from "@/components/three/mountain-mesh";
import { WebGLBoundary } from "@/components/three/webgl-boundary";
import type { AltitudeZone, Mountain } from "@/lib/types";

interface ScrollySceneProps {
  mountain: Mountain;
  scrollProgressRef: MutableRefObject<number>;
  freeExplore: boolean;
  lightTheme: boolean;
  motionPaused: boolean;
  reducedMotion: boolean;
  onSceneReady?: () => void;
}

function interpolateZoneState(zones: AltitudeZone[], progress: number) {
  if (zones.length === 0) {
    return {
      camPos: new THREE.Vector3(6, 3.2, 6),
      camTarget: new THREE.Vector3(0, 1.8, 0),
      fogColor: new THREE.Color("#15201e"),
      fogDensity: 0.025,
      skyColor: new THREE.Color("#101716"),
      sunIntensity: 1.2,
    };
  }

  if (zones.length === 1) {
    const z = zones[0];
    return {
      camPos: new THREE.Vector3(z.camPosX, z.camPosY, z.camPosZ),
      camTarget: new THREE.Vector3(z.camTargetX, z.camTargetY, z.camTargetZ),
      fogColor: new THREE.Color(z.fogColor),
      fogDensity: z.fogDensity,
      skyColor: new THREE.Color(z.skyTopColor),
      sunIntensity: z.sunIntensity,
    };
  }

  const clamped = Math.max(0, Math.min(1, progress));
  const scaled = clamped * (zones.length - 1);
  const idx = Math.min(zones.length - 2, Math.floor(scaled));
  const localT = scaled - idx;
  // Smoothstep for cinematic ease between altitude chapters.
  const smoothT = localT * localT * (3 - 2 * localT);

  const a = zones[idx];
  const b = zones[idx + 1];

  return {
    camPos: new THREE.Vector3(a.camPosX, a.camPosY, a.camPosZ).lerp(
      new THREE.Vector3(b.camPosX, b.camPosY, b.camPosZ),
      smoothT
    ),
    camTarget: new THREE.Vector3(a.camTargetX, a.camTargetY, a.camTargetZ).lerp(
      new THREE.Vector3(b.camTargetX, b.camTargetY, b.camTargetZ),
      smoothT
    ),
    fogColor: new THREE.Color(a.fogColor).lerp(
      new THREE.Color(b.fogColor),
      smoothT
    ),
    fogDensity: THREE.MathUtils.lerp(a.fogDensity, b.fogDensity, smoothT),
    skyColor: new THREE.Color(a.skyTopColor).lerp(
      new THREE.Color(b.skyTopColor),
      smoothT
    ),
    sunIntensity: THREE.MathUtils.lerp(a.sunIntensity, b.sunIntensity, smoothT),
  };
}

function AtmosphericParticles({
  peakHeight,
  isAlpine,
  motionPaused,
  reducedMotion,
}: {
  peakHeight: number;
  isAlpine: boolean;
  motionPaused: boolean;
  reducedMotion: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const count = 180;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * Math.PI * 2 * 7.3;
      const dist = 1.4 + ((i * 37) % 100) / 100 * 5.2;
      positions[i * 3] = Math.cos(angle) * dist;
      positions[i * 3 + 1] = 0.6 + ((i * 53) % 100) / 100 * (peakHeight + 1.4);
      positions[i * 3 + 2] = Math.sin(angle) * dist;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, [peakHeight]);

  const spriteTexture = useMemo(() => {
    const size = 64;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createRadialGradient(
        size / 2,
        size / 2,
        2,
        size / 2,
        size / 2,
        size / 2
      );
      grad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
      grad.addColorStop(0.45, "rgba(255, 255, 255, 0.35)");
      grad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
    }
    const tex = new THREE.CanvasTexture(canvas);
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
      spriteTexture.dispose();
    };
  }, [geometry, spriteTexture]);

  useFrame((_, delta) => {
    if (!pointsRef.current || motionPaused || reducedMotion) return;
    pointsRef.current.rotation.y += delta * 0.035;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        map={spriteTexture}
        color={isAlpine ? "#e3f2fa" : "#e8e4d8"}
        size={isAlpine ? 0.14 : 0.22}
        transparent
        alphaTest={0.02}
        opacity={0.42}
        depthWrite={false}
      />
    </points>
  );
}

function ScrollyStage({
  mountain,
  scrollProgressRef,
  freeExplore,
  lightTheme,
  motionPaused,
  reducedMotion,
  onSceneReady,
}: ScrollySceneProps) {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const sunRef = useRef<THREE.DirectionalLight>(null);
  const bgColorRef = useRef<THREE.Color>(null);
  const fogRef = useRef<THREE.FogExp2>(null);
  const currentLook = useRef(new THREE.Vector3(0, 1.8, 0));
  const readySignaled = useRef(false);

  const peakHeight = Math.max(2.3, (mountain.elevationMeters / 4884) * 5.0);

  useEffect(() => {
    if (!readySignaled.current) {
      readySignaled.current = true;
      onSceneReady?.();
    }
  }, [onSceneReady]);

  // Synchronize OrbitControls target cleanly when entering Free Explore mode.
  useEffect(() => {
    if (freeExplore && controlsRef.current) {
      controlsRef.current.target.copy(currentLook.current);
      controlsRef.current.update();
    }
  }, [freeExplore]);

  useFrame((state, delta) => {
    const interpolated = interpolateZoneState(
      mountain.zones,
      scrollProgressRef.current
    );

    // Blend atmospheric backdrop harmoniously with Light or Dark theme.
    const bgTarget = lightTheme
      ? interpolated.skyColor.clone().lerp(new THREE.Color("#ece8de"), 0.72)
      : interpolated.skyColor.clone().lerp(new THREE.Color("#0c0f0e"), 0.35);

    const fogTarget = lightTheme
      ? interpolated.fogColor.clone().lerp(new THREE.Color("#ebe6da"), 0.68)
      : interpolated.fogColor;

    if (bgColorRef.current) {
      bgColorRef.current.lerp(bgTarget, Math.min(1, delta * 4));
    }

    if (fogRef.current) {
      fogRef.current.color.lerp(fogTarget, Math.min(1, delta * 4));
      fogRef.current.density = THREE.MathUtils.lerp(
        fogRef.current.density,
        interpolated.fogDensity,
        Math.min(1, delta * 4)
      );
    }

    if (sunRef.current) {
      sunRef.current.intensity = THREE.MathUtils.lerp(
        sunRef.current.intensity,
        lightTheme ? interpolated.sunIntensity * 1.15 : interpolated.sunIntensity,
        Math.min(1, delta * 3)
      );
    }

    if (freeExplore) return;

    const desiredPos = interpolated.camPos.clone();
    if (!motionPaused && !reducedMotion) {
      desiredPos.x += Math.sin(state.clock.elapsedTime * 0.28) * 0.14;
      desiredPos.y += Math.cos(state.clock.elapsedTime * 0.22) * 0.08;
    }

    const step = reducedMotion ? 1 : Math.min(1, delta * 4.5);
    camera.position.lerp(desiredPos, step);
    currentLook.current.lerp(interpolated.camTarget, step);
    camera.lookAt(currentLook.current);
  });

  const initialBg = lightTheme ? "#ece8de" : "#0c0f0e";

  return (
    <>
      <color ref={bgColorRef} attach="background" args={[initialBg]} />
      <fogExp2 ref={fogRef} attach="fog" args={[initialBg, 0.025]} />

      <ambientLight intensity={lightTheme ? 0.85 : 0.42} />
      <directionalLight
        ref={sunRef}
        position={[7, 11, 6]}
        intensity={1.2}
        color={mountain.themeSeed === "alpine" ? "#d9ecfa" : "#f7d5a8"}
        castShadow
      />
      <directionalLight
        position={[-7, 4, -5]}
        intensity={0.4}
        color="#6a95ad"
      />

      <MountainMesh
        profile={mountain.terrainProfile}
        peakHeight={peakHeight}
        radius={4.8}
        detail="high"
        lightTheme={lightTheme}
        modelUrl={mountain.modelUrl}
      />

      {/* Base cartographic elevation datum disc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <ringGeometry args={[4.75, 4.82, 72]} />
        <meshBasicMaterial
          color={lightTheme ? "#7d5218" : "#d9a05b"}
          transparent
          opacity={0.35}
        />
      </mesh>

      <AtmosphericParticles
        peakHeight={peakHeight}
        isAlpine={mountain.themeSeed === "alpine"}
        motionPaused={motionPaused}
        reducedMotion={reducedMotion}
      />

      <OrbitControls
        ref={controlsRef}
        enabled={freeExplore}
        enableDamping
        dampingFactor={0.07}
        minDistance={2.4}
        maxDistance={15}
        maxPolarAngle={Math.PI * 0.48}
      />
    </>
  );
}

export function ScrollyScene(props: ScrollySceneProps) {
  return (
    <WebGLBoundary
      fallbackTitle={`Model 3D ${props.mountain.name} tidak dapat dimuat`}
      fallbackBody="Anda tetap dapat menggulir seluruh zona elevasi, membuka catatan flora dan fauna, serta mengikuti kuis puncak di bawah."
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [7, 3, 7], fov: 42, near: 0.1, far: 90 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <ScrollyStage {...props} />
      </Canvas>
    </WebGLBoundary>
  );
}
