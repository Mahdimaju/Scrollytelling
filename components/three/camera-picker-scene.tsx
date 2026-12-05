"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { MountainMesh } from "@/components/three/mountain-mesh";
import { WebGLBoundary } from "@/components/three/webgl-boundary";
import { IconCamera } from "@/components/icons";
import type { Mountain } from "@/lib/types";

export interface CameraSnapshot {
  camPosX: number;
  camPosY: number;
  camPosZ: number;
  camTargetX: number;
  camTargetY: number;
  camTargetZ: number;
}

interface CameraPickerSceneProps {
  mountain: Mountain;
  initialCamera: CameraSnapshot;
  lightTheme: boolean;
  onCapture: (snapshot: CameraSnapshot) => void;
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function PickerRig({
  initialCamera,
  liveRef,
}: {
  initialCamera: CameraSnapshot;
  liveRef: React.MutableRefObject<CameraSnapshot>;
}) {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  useEffect(() => {
    camera.position.set(
      initialCamera.camPosX,
      initialCamera.camPosY,
      initialCamera.camPosZ
    );
    if (controlsRef.current) {
      controlsRef.current.target.set(
        initialCamera.camTargetX,
        initialCamera.camTargetY,
        initialCamera.camTargetZ
      );
      controlsRef.current.update();
    } else {
      camera.lookAt(
        initialCamera.camTargetX,
        initialCamera.camTargetY,
        initialCamera.camTargetZ
      );
    }
    liveRef.current = { ...initialCamera };
  }, [camera, initialCamera, liveRef]);

  useFrame(() => {
    const t = controlsRef.current?.target;
    liveRef.current = {
      camPosX: round2(camera.position.x),
      camPosY: round2(camera.position.y),
      camPosZ: round2(camera.position.z),
      camTargetX: round2(t?.x ?? 0),
      camTargetY: round2(t?.y ?? 1.5),
      camTargetZ: round2(t?.z ?? 0),
    };
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.08}
      minDistance={2}
      maxDistance={16}
    />
  );
}

export function CameraPickerScene({
  mountain,
  initialCamera,
  lightTheme,
  onCapture,
}: CameraPickerSceneProps) {
  const liveRef = useRef<CameraSnapshot>(initialCamera);
  const [capturedMessage, setCapturedMessage] = useState("");
  const peakHeight = Math.max(2.3, (mountain.elevationMeters / 4884) * 5.0);
  const bg = lightTheme ? "#ece7dc" : "#0e1312";

  const handleCapture = () => {
    const snap = { ...liveRef.current };
    onCapture(snap);
    setCapturedMessage(
      `Ditangkap: Pos (${snap.camPosX}, ${snap.camPosY}, ${snap.camPosZ}) ke Target (${snap.camTargetX}, ${snap.camTargetY}, ${snap.camTargetZ})`
    );
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-outline-variant bg-surface-low">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant px-4 py-3">
        <div>
          <p className="text-sm font-semibold text-on-surface">
            Visual 3D Camera Picker
          </p>
          <p className="text-xs text-on-surface-variant">
            Putar dan perbesar model 3D gunung, lalu tangkap koordinat kamera otomatis.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCapture}
          className="m3-interactive inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-4 text-xs font-semibold text-on-primary sm:text-sm"
        >
          <IconCamera size={17} />
          <span>Tangkap Posisi Kamera</span>
        </button>
      </div>

      <div className="h-72 w-full cursor-grab active:cursor-grabbing sm:h-80">
        <WebGLBoundary
          fallbackTitle="Mini-viewport 3D tidak tersedia"
          fallbackBody="Anda tetap dapat mengisi angka koordinat camPos dan camTarget secara manual pada formulir di bawah."
        >
          <Canvas
            dpr={[1, 1.5]}
            camera={{
              position: [
                initialCamera.camPosX,
                initialCamera.camPosY,
                initialCamera.camPosZ,
              ],
              fov: 42,
            }}
          >
            <color attach="background" args={[bg]} />
            <ambientLight intensity={lightTheme ? 0.9 : 0.55} />
            <directionalLight position={[6, 10, 6]} intensity={1.25} />
            <MountainMesh
              profile={mountain.terrainProfile}
              peakHeight={peakHeight}
              radius={4.6}
              detail="low"
              lightTheme={lightTheme}
              modelUrl={mountain.modelUrl}
            />
            <PickerRig initialCamera={initialCamera} liveRef={liveRef} />
          </Canvas>
        </WebGLBoundary>
      </div>

      {capturedMessage ? (
        <p
          role="status"
          aria-live="polite"
          className="border-t border-outline-variant bg-primary-container px-4 py-2 font-mono-tabular text-xs text-on-primary-container"
        >
          {capturedMessage}
        </p>
      ) : null}
    </div>
  );
}
