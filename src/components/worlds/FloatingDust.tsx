/* eslint-disable react-hooks/purity, prefer-const, @typescript-eslint/no-unused-vars */
"use client";
import { rand } from "@/lib/math";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { theme } from "@/lib/theme";

export default function FloatingDust({ count = 150 }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const x = (rand() - 0.5) * 20;
      const y = (rand() - 0.5) * 20;
      const z = (rand() - 0.5) * 20;
      const factor = rand() * 100;
      const speed = 0.01 + rand() / 200;
      const scale = rand() * 0.04;
      temp.push({ x, y, z, factor, speed, scale });
    }
    return temp;
  }, [count]);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    particles.forEach((particle, i) => {
      let { speed, x, y, z, scale } = particle;
      const t = state.clock.elapsedTime * speed;
      
      dummy.position.set(
        x + Math.cos(t) + Math.sin(t * 1) / 10,
        y + Math.sin(t) + Math.cos(t * 2) / 10,
        z + Math.cos(t) + Math.sin(t * 3) / 10
      );
      dummy.scale.set(scale, scale, scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color={theme.champagne} transparent opacity={0.3} toneMapped={false} />
    </instancedMesh>
  );
}
