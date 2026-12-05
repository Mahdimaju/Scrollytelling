"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Line, OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { MountainMesh } from "@/components/three/mountain-mesh";
import { WebGLBoundary } from "@/components/three/webgl-boundary";
import type { CompareMountainItem } from "@/lib/types";

interface ComparisonSceneProps {
  mountains: CompareMountainItem[];
  focusedSlug: string | null;
  onSelectMountain: (slug: string) => void;
  showElevationLines: boolean;
  showPeakLabels: boolean;
  lightTheme: boolean;
  reducedMotion: boolean;
}

const SPACING = 3.85;
const REFERENCE_METERS = [1000, 2000, 3000, 4000, 5000];

// Pure WebGL CanvasTexture sprite label: avoids Drei Html DOM portal unmount races in React 19 and respects canvas layering.
function WebGLLabelSprite({
  title,
  subtitle,
  position,
  highlighted,
  lightTheme,
  scaleWidth = 2.4,
  onClick,
}: {
  title: string;
  subtitle?: string;
  position: [number, number, number];
  highlighted?: boolean;
  lightTheme: boolean;
  scaleWidth?: number;
  onClick?: () => void;
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 384;
    canvas.height = subtitle ? 128 : 80;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const w = canvas.width;
      const h = canvas.height;
      const r = 34;

      ctx.beginPath();
      ctx.moveTo(r, 4);
      ctx.arcTo(w - 4, 4, w - 4, h - 4, r);
      ctx.arcTo(w - 4, h - 4, 4, h - 4, r);
      ctx.arcTo(4, h - 4, 4, 4, r);
      ctx.arcTo(4, 4, w - 4, 4, r);
      ctx.closePath();

      const bg = highlighted
        ? lightTheme
          ? "#7D5218"
          : "#E4B06A"
        : lightTheme
          ? "rgba(240, 236, 226, 0.96)"
          : "rgba(21, 26, 24, 0.94)";
      const fg = highlighted
        ? lightTheme
          ? "#FFFFFF"
          : "#1C1408"
        : lightTheme
          ? "#191D1A"
          : "#F4F5F0";
      const subFg = highlighted
        ? lightTheme
          ? "rgba(255,255,255,0.88)"
          : "rgba(28,20,8,0.82)"
        : lightTheme
          ? "#4A524D"
          : "#B4BDB7";

      ctx.fillStyle = bg;
      ctx.fill();
      ctx.strokeStyle = highlighted
        ? bg
        : lightTheme
          ? "rgba(25, 29, 26, 0.18)"
          : "rgba(244, 245, 240, 0.18)";
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = fg;
      ctx.font = subtitle ? "600 34px sans-serif" : "600 32px monospace";
      ctx.fillText(title, w / 2, subtitle ? h * 0.37 : h * 0.52);

      if (subtitle) {
        ctx.fillStyle = subFg;
        ctx.font = "500 28px monospace";
        ctx.fillText(subtitle, w / 2, h * 0.72);
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, [highlighted, lightTheme, subtitle, title]);

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  const aspect = subtitle ? 128 / 384 : 80 / 384;

  return (
    <sprite
      position={position}
      scale={[scaleWidth, scaleWidth * aspect, 1]}
      onClick={
        onClick
          ? (event) => {
              event.stopPropagation();
              onClick();
            }
          : undefined
      }
    >
      <spriteMaterial map={texture} transparent depthTest={false} />
    </sprite>
  );
}

function ComparisonCameraRig({
  focusX,
  focusHeight,
  hasFocus,
  reducedMotion,
}: {
  focusX: number;
  focusHeight: number;
  hasFocus: boolean;
  reducedMotion: boolean;
}) {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const targetPos = useRef(new THREE.Vector3(0, 6.2, 28));
  const targetLook = useRef(new THREE.Vector3(0, 2.7, 0));
  const animating = useRef(false);

  useEffect(() => {
    if (hasFocus) {
      targetPos.current.set(focusX, Math.max(3.1, focusHeight * 0.92), 9.6);
      targetLook.current.set(focusX, focusHeight * 0.54, 0);
    } else {
      targetPos.current.set(0, 6.2, 28);
      targetLook.current.set(0, 2.7, 0);
    }
    animating.current = true;
  }, [focusHeight, focusX, hasFocus]);

  useFrame((_, delta) => {
    if (!animating.current) return;
    const step = reducedMotion ? 1 : Math.min(1, delta * 4.2);
    camera.position.lerp(targetPos.current, step);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(targetLook.current, step);
      controlsRef.current.update();
    } else {
      camera.lookAt(targetLook.current);
    }

    if (camera.position.distanceTo(targetPos.current) < 0.08) {
      animating.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.08}
      minDistance={5}
      maxDistance={42}
      maxPolarAngle={Math.PI * 0.49}
      onStart={() => {
        animating.current = false;
      }}
    />
  );
}

export function ComparisonScene({
  mountains,
  focusedSlug,
  onSelectMountain,
  showElevationLines,
  showPeakLabels,
  lightTheme,
  reducedMotion,
}: ComparisonSceneProps) {
  const totalWidth = Math.max(1, mountains.length - 1) * SPACING;
  const startX = -totalWidth / 2;

  const positions = useMemo(
    () =>
      mountains.map((m, index) => ({
        mountain: m,
        x: startX + index * SPACING,
        // Exact proportional elevation scale: 1.000 mdpl = 1.0 3D unit.
        height: m.elevationMeters / 1000,
      })),
    [mountains, startX]
  );

  const focusedEntry =
    positions.find((p) => p.mountain.slug === focusedSlug) ?? null;

  const bgColor = lightTheme ? "#efebe2" : "#0c0f0e";
  const lineHalfWidth = totalWidth / 2 + 2.8;

  return (
    <WebGLBoundary
      fallbackTitle="Kanvas Perbandingan Skala 3D tidak tersedia"
      fallbackBody="Anda tetap dapat membandingkan angka elevasi seluruh 7 gunung melalui daftar dan panel ringkasan di layar."
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 6.2, 28], fov: 37, near: 0.1, far: 140 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={[bgColor]} />
        <fog attach="fog" args={[bgColor, 32, 68]} />

        <ambientLight intensity={lightTheme ? 0.92 : 0.48} />
        <directionalLight
          position={[12, 16, 12]}
          intensity={lightTheme ? 1.3 : 1.15}
          color="#f7d8ac"
        />
        <directionalLight
          position={[-12, 8, -8]}
          intensity={0.45}
          color="#78a4bf"
        />

        {/* Cartographic scale base plane */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
          <planeGeometry args={[lineHalfWidth * 2 + 8, 12]} />
          <meshStandardMaterial
            color={lightTheme ? "#e3ddd0" : "#121715"}
            roughness={0.95}
          />
        </mesh>

        {/* Functional 1.000m - 5.000m horizontal scale reference lines (PRD 3.3, R-07 justified) */}
        {showElevationLines
          ? REFERENCE_METERS.map((meters) => {
              const y = meters / 1000;
              return (
                <group key={meters}>
                  <Line
                    points={[
                      [-lineHalfWidth, y, -2.4],
                      [lineHalfWidth, y, -2.4],
                    ]}
                    color={lightTheme ? "#7d5218" : "#d9a05b"}
                    lineWidth={meters === 5000 ? 1.5 : 1}
                    transparent
                    opacity={meters === 5000 ? 0.55 : 0.3}
                  />
                  <WebGLLabelSprite
                    title={`${meters.toLocaleString("id-ID")}m`}
                    position={[-lineHalfWidth - 0.9, y, -2.4]}
                    lightTheme={lightTheme}
                    scaleWidth={1.6}
                  />
                </group>
              );
            })
          : null}

        {positions.map(({ mountain, x, height }) => {
          const isFocused = mountain.slug === focusedSlug;
          return (
            <group key={mountain.id} position={[x, 0, 0]}>
              <MountainMesh
                profile={mountain.terrainProfile}
                peakHeight={height}
                radius={1.72}
                detail="low"
                lightTheme={lightTheme}
                modelUrl={mountain.modelUrl}
                highlighted={isFocused}
                onSelect={() => onSelectMountain(mountain.slug)}
              />

              <Line
                points={[
                  [0, height, 0],
                  [0, height + 0.36, 0],
                ]}
                color={
                  isFocused
                    ? "#e4b06a"
                    : mountain.mountainType === "Vulkanik"
                      ? "#c85a3a"
                      : "#4a705b"
                }
                lineWidth={isFocused ? 2 : 1.2}
              />

              {showPeakLabels ? (
                <WebGLLabelSprite
                  title={mountain.name.replace("Gunung ", "")}
                  subtitle={`${mountain.elevationMeters.toLocaleString("id-ID")}m`}
                  position={[0, height + 0.78, 0]}
                  highlighted={isFocused}
                  lightTheme={lightTheme}
                  scaleWidth={2.35}
                  onClick={() => onSelectMountain(mountain.slug)}
                />
              ) : null}
            </group>
          );
        })}

        <ComparisonCameraRig
          focusX={focusedEntry?.x ?? 0}
          focusHeight={focusedEntry?.height ?? 2.7}
          hasFocus={Boolean(focusedEntry)}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </WebGLBoundary>
  );
}
