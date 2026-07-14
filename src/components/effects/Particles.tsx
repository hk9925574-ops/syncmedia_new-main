"use client";
import { rand } from "@/lib/math";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { theme } from "@/lib/theme";

export default function Particles({ count = 3000 }) {
  const pointsRef = useRef<THREE.Points>(null);

  // Generate random positions for the particles
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const colorTheme = new THREE.Color(theme.ember);
    const colorTheme2 = new THREE.Color(theme.violet);
    const colorTheme3 = new THREE.Color(theme.paper);

    for (let i = 0; i < count; i++) {
      // X and Y spread
      pos[i * 3] = (rand() - 0.5) * 40;
      pos[i * 3 + 1] = (rand() - 0.5) * 40;
      // Z spread from 20 to -200 (to cover the whole scroll area)
      pos[i * 3 + 2] = 20 - rand() * 220;

      // Randomly assign one of our theme colors
      const randVal = rand();
      const mixedColor = randVal > 0.66 ? colorTheme : randVal > 0.33 ? colorTheme2 : colorTheme3;
      
      // Add slight variation to the color
      mixedColor.toArray(col, i * 3);
    }
    return [pos, col];
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    // Slowly rotate the entire particle field
    pointsRef.current.rotation.z -= delta * 0.02;
    pointsRef.current.rotation.y += delta * 0.01;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
