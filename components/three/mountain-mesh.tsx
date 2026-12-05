"use client";

import { Suspense, useEffect, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { buildMountainGeometry } from "@/components/three/terrain-math";
import type { TerrainProfileKey } from "@/lib/types";

interface MountainMeshProps {
  profile: TerrainProfileKey;
  peakHeight: number;
  radius?: number;
  detail?: "high" | "low";
  lightTheme?: boolean;
  modelUrl?: string;
  position?: [number, number, number];
  highlighted?: boolean;
  onSelect?: () => void;
}

function CustomGlbModel({
  url,
  peakHeight,
}: {
  url: string;
  peakHeight: number;
}) {
  const { scene } = useGLTF(url);
  const cloned = useMemo(() => {
    const copy = scene.clone(true);
    const box = new THREE.Box3().setFromObject(copy);
    const size = new THREE.Vector3();
    box.getSize(size);
    const targetScale = size.y > 0.001 ? peakHeight / size.y : 1;
    copy.scale.setScalar(targetScale);
    const centeredBox = new THREE.Box3().setFromObject(copy);
    copy.position.y -= centeredBox.min.y;
    return copy;
  }, [scene, peakHeight]);

  return <primitive object={cloned} />;
}

export function ProceduralMountainMesh({
  profile,
  peakHeight,
  radius = 4.6,
  detail = "high",
  lightTheme = false,
  position = [0, 0, 0],
  highlighted = false,
  onSelect,
}: Omit<MountainMeshProps, "modelUrl">) {
  const segments = detail === "high" ? 104 : 44;

  const geometry = useMemo(
    () => buildMountainGeometry(profile, peakHeight, radius, segments, lightTheme),
    [profile, peakHeight, radius, segments, lightTheme]
  );

  // Release GPU vertex buffers when switching mountains or unmounting (PRD 7.2).
  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  return (
    <group
      position={position}
      onClick={
        onSelect
          ? (event) => {
              event.stopPropagation();
              onSelect();
            }
          : undefined
      }
    >
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial
          vertexColors
          roughness={0.88}
          metalness={0.04}
          emissive={highlighted ? "#d9a05b" : "#000000"}
          emissiveIntensity={highlighted ? 0.14 : 0}
        />
      </mesh>
    </group>
  );
}

export function MountainMesh(props: MountainMeshProps) {
  const hasCustomGlb =
    Boolean(props.modelUrl) &&
    (props.modelUrl!.endsWith(".glb") || props.modelUrl!.endsWith(".gltf"));

  if (!hasCustomGlb) {
    return <ProceduralMountainMesh {...props} />;
  }

  return (
    <group position={props.position ?? [0, 0, 0]}>
      <Suspense fallback={<ProceduralMountainMesh {...props} position={[0, 0, 0]} />}>
        <CustomGlbModel url={props.modelUrl!} peakHeight={props.peakHeight} />
      </Suspense>
    </group>
  );
}
