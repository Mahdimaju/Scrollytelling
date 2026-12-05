"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, Line, OrbitControls } from "@react-three/drei";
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

const SPACING = 4.2;
const REFERENCE_METERS = [1000, 2000, 3000, 4000, 5000];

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
  const targetPos = useRef(new THREE.Vector3(0, 6.2, 22));
  const targetLook = useRef(new THREE.Vector3(0, 2.2, 0));
  const animating = useRef(false);

  useEffect(() => {
    if (hasFocus) {
      targetPos.current.set(focusX, Math.max(3.2, focusHeight * 0.95), 9.2);
      targetLook.current.set(focusX, focusHeight * 0.48, 0);
    } else {
      targetPos.current.set(0, 6.4, 23);
      targetLook.current.set(0, 2.1, 0);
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
      maxDistance={36}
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
  const lineHalfWidth = totalWidth / 2 + 3.2;

  return (
    <WebGLBoundary
      fallbackTitle="Kanvas Perbandingan Skala 3D tidak tersedia"
      fallbackBody="Anda tetap dapat membandingkan angka elevasi seluruh 7 gunung melalui daftar dan panel ringkasan di layar."
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 6.4, 23], fov: 38, near: 0.1, far: 120 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={[bgColor]} />
        <fog attach="fog" args={[bgColor, 26, 58]} />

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
          <planeGeometry args={[lineHalfWidth * 2 + 6, 10]} />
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
                  <Html
                    position={[-lineHalfWidth - 0.5, y, -2.4]}
                    center
                    zIndexRange={[5, 0]}
                  >
                    <span
                      className={`pointer-events-none whitespace-nowrap rounded-md px-1.5 py-0.5 font-mono-tabular text-[10px] ${
                        lightTheme
                          ? "bg-[#f0ece2]/90 text-[#4a524d]"
                          : "bg-[#151a18]/90 text-[#b4bdb7]"
                      }`}
                    >
                      {meters.toLocaleString("id-ID")}m
                    </span>
                  </Html>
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
                radius={1.85}
                detail="low"
                lightTheme={lightTheme}
                modelUrl={mountain.modelUrl}
                highlighted={isFocused}
                onSelect={() => onSelectMountain(mountain.slug)}
              />

              {/* Subtle summit height indicator pin */}
              <Line
                points={[
                  [0, height, 0],
                  [0, height + 0.35, 0],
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
                <Html
                  position={[0, height + 0.62, 0]}
                  center
                  zIndexRange={[10, 0]}
                >
                  <button
                    type="button"
                    onClick={() => onSelectMountain(mountain.slug)}
                    className={`cursor-pointer whitespace-nowrap rounded-2xl border px-2.5 py-1 text-center transition-transform hover:scale-105 ${
                      isFocused
                        ? lightTheme
                          ? "border-[#7d5218] bg-[#7d5218] text-white"
                          : "border-[#e4b06a] bg-[#e4b06a] text-[#1c1408]"
                        : lightTheme
                          ? "border-[#191d1a]/15 bg-[#f0ece2]/95 text-[#191d1a]"
                          : "border-[#f4f5f0]/15 bg-[#151a18]/95 text-[#f4f5f0]"
                    }`}
                  >
                    <span className="block text-[11px] font-semibold leading-tight">
                      {mountain.name.replace("Gunung ", "")}
                    </span>
                    <span className="block font-mono-tabular text-[10px] opacity-85">
                      {mountain.elevationMeters.toLocaleString("id-ID")}m
                    </span>
                  </button>
                </Html>
              ) : null}
            </group>
          );
        })}

        <ComparisonCameraRig
          focusX={focusedEntry?.x ?? 0}
          focusHeight={focusedEntry?.height ?? 2.4}
          hasFocus={Boolean(focusedEntry)}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </WebGLBoundary>
  );
}
