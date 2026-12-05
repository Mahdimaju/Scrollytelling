"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { fbm2D } from "@/components/three/terrain-math";
import { WebGLBoundary } from "@/components/three/webgl-boundary";
import type { Mountain } from "@/lib/types";

interface NusantaraSceneProps {
  mountains: Mountain[];
  activeSlug: string | null;
  onSelectMountain: (slug: string) => void;
  lightTheme: boolean;
  motionPaused: boolean;
  reducedMotion: boolean;
}

interface IslandPatch {
  cx: number;
  cz: number;
  rx: number;
  rz: number;
  angle: number;
  height: number;
}

// Stylized real-geography relief clusters representing Sumatra, Java, Kalimantan, Sulawesi, Nusa Tenggara, Maluku, and Papua.
const NUSANTARA_ISLANDS: IslandPatch[] = [
  // Sumatra chain
  { cx: -5.4, cz: -1.35, rx: 1.45, rz: 0.55, angle: 0.62, height: 0.42 },
  { cx: -4.2, cz: 0.05, rx: 1.45, rz: 0.52, angle: 0.62, height: 0.46 },
  // Java
  { cx: -2.1, cz: 1.25, rx: 1.55, rz: 0.34, angle: 0.14, height: 0.44 },
  // Bali & Nusa Tenggara arc
  { cx: 0.0, cz: 1.42, rx: 1.15, rz: 0.24, angle: 0.06, height: 0.42 },
  { cx: 1.55, cz: 1.52, rx: 0.8, rz: 0.22, angle: -0.05, height: 0.32 },
  // Kalimantan
  { cx: -1.15, cz: -0.95, rx: 1.55, rz: 1.28, angle: -0.18, height: 0.44 },
  // Sulawesi arms
  { cx: 1.1, cz: -0.25, rx: 0.55, rz: 0.95, angle: 0.25, height: 0.42 },
  { cx: 1.55, cz: -0.82, rx: 0.72, rz: 0.26, angle: -0.3, height: 0.35 },
  { cx: 1.55, cz: 0.28, rx: 0.58, rz: 0.28, angle: 0.45, height: 0.34 },
  // Maluku (Seram & Halmahera)
  { cx: 3.25, cz: 0.05, rx: 0.68, rz: 0.28, angle: 0.08, height: 0.4 },
  { cx: 3.2, cz: -0.95, rx: 0.38, rz: 0.55, angle: 0.12, height: 0.3 },
  // Papua
  { cx: 5.55, cz: 0.18, rx: 1.85, rz: 0.98, angle: 0.24, height: 0.62 },
];

function ArchipelagoTerrain({ lightTheme }: { lightTheme: boolean }) {
  const geometry = useMemo(() => {
    const geom = new THREE.PlaneGeometry(18, 9.5, 160, 88);
    geom.rotateX(-Math.PI / 2);
    const pos = geom.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(pos.count * 3);

    const cDeepSea = new THREE.Color(lightTheme ? "#c9d4cc" : "#0b1111");
    const cShelf = new THREE.Color(lightTheme ? "#b8c7be" : "#122120");
    const cCoast = new THREE.Color(lightTheme ? "#5a755f" : "#223b2d");
    const cHighland = new THREE.Color(lightTheme ? "#8b7956" : "#4d5c46");
    const cRidge = new THREE.Color(lightTheme ? "#7d5218" : "#c7934f");

    const col = new THREE.Color();

    for (let i = 0; i < pos.count; i += 1) {
      const x = pos.getX(i);
      const z = pos.getZ(i);

      let elevation = 0;
      for (const patch of NUSANTARA_ISLANDS) {
        const dx = x - patch.cx;
        const dz = z - patch.cz;
        const cosA = Math.cos(patch.angle);
        const sinA = Math.sin(patch.angle);
        const rx = (dx * cosA - dz * sinA) / patch.rx;
        const rz = (dx * sinA + dz * cosA) / patch.rz;
        const distSq = rx * rx + rz * rz;
        if (distSq < 2.2) {
          const contrib = Math.exp(-distSq * 1.45) * patch.height;
          elevation = Math.max(elevation, contrib);
        }
      }

      const noise = fbm2D(x * 0.9, z * 0.9, 17, 3) * 0.08;
      const landHeight = Math.max(0, elevation + (elevation > 0.08 ? noise : 0));

      if (landHeight > 0.07) {
        pos.setY(i, landHeight);
        const t = Math.min(1, (landHeight - 0.07) / 0.55);
        if (t < 0.55) col.copy(cCoast).lerp(cHighland, t / 0.55);
        else col.copy(cHighland).lerp(cRidge, (t - 0.55) / 0.45);
      } else {
        pos.setY(i, 0);
        const shelfFactor = Math.min(1, elevation / 0.08);
        col.copy(cDeepSea).lerp(cShelf, shelfFactor);
      }

      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    geom.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geom.computeVertexNormals();
    return geom;
  }, [lightTheme]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  return (
    <mesh geometry={geometry} receiveShadow>
      <meshStandardMaterial vertexColors roughness={0.9} metalness={0.05} />
    </mesh>
  );
}

function SummitBeacon({
  mountain,
  selected,
  onSelect,
  motionPaused,
  reducedMotion,
  lightTheme,
}: {
  mountain: Mountain;
  selected: boolean;
  onSelect: () => void;
  motionPaused: boolean;
  reducedMotion: boolean;
  lightTheme: boolean;
}) {
  const ringRef = useRef<THREE.Mesh>(null);
  const pinHeight = 0.55 + (mountain.elevationMeters / 4884) * 1.35;
  const [mx, mz] = mountain.mapPosition;

  const pinColor =
    mountain.themeSeed === "alpine"
      ? "#8bb4cc"
      : mountain.themeSeed === "caldera"
        ? "#d96b45"
        : mountain.themeSeed === "moss"
          ? "#5ca37a"
          : "#e4b06a";

  useFrame((state) => {
    if (!ringRef.current) return;
    if (motionPaused || reducedMotion) {
      ringRef.current.scale.setScalar(selected ? 1.35 : 1);
      return;
    }
    const pulse =
      1 + Math.sin(state.clock.elapsedTime * 2.2 + mountain.orderIndex) * 0.16;
    ringRef.current.scale.setScalar(selected ? pulse * 1.35 : pulse);
  });

  return (
    <group position={[mx, 0.36, mz]}>
      {/* Vertical elevation spire proportional to actual summit height */}
      <mesh
        position={[0, pinHeight / 2, 0]}
        onClick={(event) => {
          event.stopPropagation();
          onSelect();
        }}
      >
        <cylinderGeometry args={[0.025, 0.055, pinHeight, 12]} />
        <meshStandardMaterial
          color={selected ? "#e4b06a" : pinColor}
          emissive={selected ? "#e4b06a" : pinColor}
          emissiveIntensity={selected ? 0.95 : 0.45}
          roughness={0.3}
        />
      </mesh>

      {/* Peak orb beacon (the single deliberate glow focal point per antislop R-13) */}
      <mesh
        position={[0, pinHeight + 0.08, 0]}
        onClick={(event) => {
          event.stopPropagation();
          onSelect();
        }}
      >
        <sphereGeometry args={[selected ? 0.16 : 0.11, 20, 20]} />
        <meshStandardMaterial
          color={selected ? "#fcead2" : pinColor}
          emissive={selected ? "#e4b06a" : pinColor}
          emissiveIntensity={selected ? 1.4 : 0.7}
        />
      </mesh>

      {/* Topographic target ring */}
      <mesh
        ref={ringRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.04, 0]}
      >
        <ringGeometry args={[0.18, 0.23, 32]} />
        <meshBasicMaterial
          color={selected ? "#e4b06a" : pinColor}
          transparent
          opacity={selected ? 0.92 : 0.48}
          side={THREE.DoubleSide}
        />
      </mesh>

      {selected ? (
        <Html
          position={[0, pinHeight + 0.55, 0]}
          center
          distanceFactor={12}
          zIndexRange={[10, 0]}
        >
          <div
            className={`pointer-events-none whitespace-nowrap rounded-2xl border px-3 py-1.5 text-center shadow-md ${
              lightTheme
                ? "border-[#191d1a]/15 bg-[#f0ece2]/95 text-[#191d1a]"
                : "border-[#f4f5f0]/15 bg-[#151a18]/95 text-[#f4f5f0]"
            }`}
          >
            <p className="font-display text-base leading-tight">
              {mountain.name}
            </p>
            <p className="font-mono-tabular text-[11px] opacity-80">
              {mountain.elevationMeters.toLocaleString("id-ID")} mdpl
            </p>
          </div>
        </Html>
      ) : null}
    </group>
  );
}

function CameraRig({
  activeMountain,
  motionPaused,
  reducedMotion,
}: {
  activeMountain: Mountain | null;
  motionPaused: boolean;
  reducedMotion: boolean;
}) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0.4, 7.2, 9.6));
  const targetLook = useRef(new THREE.Vector3(0.2, 0.3, 0.2));
  const currentLook = useRef(new THREE.Vector3(0.2, 0.3, 0.2));

  useEffect(() => {
    if (activeMountain) {
      const [mx, mz] = activeMountain.mapPosition;
      targetPos.current.set(mx * 0.72 + 0.6, 4.7, mz + 5.6);
      targetLook.current.set(mx, 0.65, mz);
    } else {
      targetPos.current.set(0.4, 7.2, 9.6);
      targetLook.current.set(0.2, 0.3, 0.2);
    }
  }, [activeMountain]);

  useFrame((state, delta) => {
    const lerpSpeed = reducedMotion ? 1 : Math.min(1, delta * 2.8);
    const desired = targetPos.current.clone();

    if (!motionPaused && !reducedMotion && !activeMountain) {
      desired.x += Math.sin(state.clock.elapsedTime * 0.18) * 0.55;
      desired.y += Math.cos(state.clock.elapsedTime * 0.15) * 0.18;
    }

    camera.position.lerp(desired, lerpSpeed);
    currentLook.current.lerp(targetLook.current, lerpSpeed);
    camera.lookAt(currentLook.current);
  });

  return null;
}

export function NusantaraScene({
  mountains,
  activeSlug,
  onSelectMountain,
  lightTheme,
  motionPaused,
  reducedMotion,
}: NusantaraSceneProps) {
  const activeMountain =
    mountains.find((m) => m.slug === activeSlug) ?? null;

  const bgColor = lightTheme ? "#e8ebe5" : "#0b100f";

  return (
    <WebGLBoundary
      fallbackTitle="Peta 3D Nusantara sedang dialihkan"
      fallbackBody="Perangkat Anda tidak mengaktifkan WebGL saat ini. Anda tetap dapat memilih salah satu dari 7 puncak pada bilah bawah untuk membaca ekspedisi."
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0.4, 7.2, 9.6], fov: 40, near: 0.1, far: 80 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={[bgColor]} />
        <fog attach="fog" args={[bgColor, 12, 27]} />

        <ambientLight intensity={lightTheme ? 0.9 : 0.45} />
        <directionalLight
          position={[8, 12, 6]}
          intensity={lightTheme ? 1.35 : 1.15}
          color={lightTheme ? "#fff6e5" : "#f2cfa0"}
        />
        <directionalLight
          position={[-8, 5, -6]}
          intensity={0.45}
          color="#6fa2bf"
        />

        <ArchipelagoTerrain lightTheme={lightTheme} />

        {/* Subtle equatorial latitude reference line for Indonesia's real geography (0° Equator) */}
        <mesh position={[0, 0.03, -0.55]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[17.2, 0.02]} />
          <meshBasicMaterial
            color={lightTheme ? "#7d5218" : "#d9a05b"}
            transparent
            opacity={0.32}
          />
        </mesh>

        {mountains.map((mountain) => (
          <SummitBeacon
            key={mountain.id}
            mountain={mountain}
            selected={mountain.slug === activeSlug}
            onSelect={() => onSelectMountain(mountain.slug)}
            motionPaused={motionPaused}
            reducedMotion={reducedMotion}
            lightTheme={lightTheme}
          />
        ))}

        <CameraRig
          activeMountain={activeMountain}
          motionPaused={motionPaused}
          reducedMotion={reducedMotion}
        />
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          enableRotate={false}
        />
      </Canvas>
    </WebGLBoundary>
  );
}
