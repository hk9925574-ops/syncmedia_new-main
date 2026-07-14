"use client";
import { rand } from "@/lib/math";

import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { theme } from "@/lib/theme";

const NUM_PARTICLES = 1500;
const NUM_BARS = 5;

export default function Scene10Measurement() {
  const groupRef = useRef<THREE.Group>(null);
  const instancedMeshRef = useRef<THREE.InstancedMesh>(null);
  
  // Create target positions for each particle to form 5 distinct bars
  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(NUM_PARTICLES * 3);
    const col = new Float32Array(NUM_PARTICLES * 3);
    
    const color1 = new THREE.Color(theme.ember);
    const color2 = new THREE.Color(theme.violet);
    
    for (let i = 0; i < NUM_PARTICLES; i++) {
      const barIndex = i % NUM_BARS;
      
      // Target position inside the bar volume
      // Bars are spaced by 1 unit on X, starting at -2
      const x = -2 + barIndex + (rand() - 0.5) * 0.4;
      // Y height is based on the bar (creates a staircase chart)
      const height = 1 + barIndex * 0.5;
      const y = rand() * height;
      const z = (rand() - 0.5) * 0.4;
      
      pos[i * 3 + 0] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      
      // Color based on bar index
      const c = barIndex % 2 === 0 ? color1 : color2;
      col[i * 3 + 0] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Initialize random scattering for entry animation
  useEffect(() => {
    if (!instancedMeshRef.current) return;
    for (let i = 0; i < NUM_PARTICLES; i++) {
      dummy.position.set(
        (rand() - 0.5) * 20,
        (rand() - 0.5) * 20 + 5,
        (rand() - 0.5) * 20
      );
      dummy.updateMatrix();
      instancedMeshRef.current.setMatrixAt(i, dummy.matrix);
      
      const c = new THREE.Color(colors[i * 3], colors[i * 3 + 1], colors[i * 3 + 2]);
      instancedMeshRef.current.setColorAt(i, c);
    }
    instancedMeshRef.current.instanceMatrix.needsUpdate = true;
    if (instancedMeshRef.current.instanceColor) {
      instancedMeshRef.current.instanceColor.needsUpdate = true;
    }
  }, [dummy, colors]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }

    if (instancedMeshRef.current) {
      // Swarm particles towards their target bar positions
      for (let i = 0; i < NUM_PARTICLES; i++) {
        instancedMeshRef.current.getMatrixAt(i, dummy.matrix);
        dummy.position.setFromMatrixPosition(dummy.matrix);

        // Add some noise/breathing to the target Y so the bars feel alive
        const barIndex = i % NUM_BARS;
        const breath = Math.sin(state.clock.elapsedTime * 2 + barIndex) * 0.2;
        const targetY = positions[i * 3 + 1] * (1 + breath);

        // Lerp towards target
        dummy.position.x = THREE.MathUtils.lerp(dummy.position.x, positions[i * 3 + 0], delta * 2);
        dummy.position.y = THREE.MathUtils.lerp(dummy.position.y, targetY, delta * 2);
        dummy.position.z = THREE.MathUtils.lerp(dummy.position.z, positions[i * 3 + 2], delta * 2);
        
        // Spin individual particles
        dummy.rotation.x += delta * (i % 2 === 0 ? 1 : -1);
        dummy.rotation.y += delta;
        
        dummy.updateMatrix();
        instancedMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      instancedMeshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group position={[0, -2, -180]} ref={groupRef}>
      <instancedMesh ref={instancedMeshRef} args={[undefined, undefined, NUM_PARTICLES]}>
        <boxGeometry args={[0.04, 0.04, 0.04]} />
        <meshBasicMaterial toneMapped={false} transparent opacity={0.8} />
      </instancedMesh>
      
      {/* Dynamic ambient lights */}
      <spotLight position={[5, 10, 5]} intensity={50} angle={0.5} penumbra={1} color={theme.violet} />
      <spotLight position={[-5, 5, -5]} intensity={50} angle={0.5} penumbra={1} color={theme.ember} />
    </group>
  );
}
