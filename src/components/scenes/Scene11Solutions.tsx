"use client";
import { rand } from "@/lib/math";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { theme } from "@/lib/theme";

export default function Scene11Solutions() {
  const groupRef = useRef<THREE.Group>(null);
  
  // Create an interconnected constellation of nodes
  const nodes = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 20; i++) {
      temp.push({
        position: new THREE.Vector3(
          (rand() - 0.5) * 8,
          (rand() - 0.5) * 8,
          (rand() - 0.5) * 4
        ),
        color: rand() > 0.5 ? theme.violet : theme.champagne,
      });
    }
    return temp;
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y -= delta * 0.1;
      groupRef.current.rotation.x += delta * 0.05;
    }
  });

  return (
    <group position={[0, 0, -200]} ref={groupRef}>
      {nodes.map((node, i) => (
        <mesh key={i} position={node.position}>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshBasicMaterial color={node.color} toneMapped={false} />
          
          {/* Connect node to center for network look */}
          <line>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                args={[
                  new Float32Array([
                    0, 0, 0,
                    node.position.x * 0.9, node.position.y * 0.9, node.position.z * 0.9
                  ]),
                  3
                ]}
              />
            </bufferGeometry>
            <lineBasicMaterial color={node.color} transparent opacity={0.3} />
          </line>
        </mesh>
      ))}

      {/* Central glow */}
      <pointLight intensity={30} color={theme.ember} distance={20} />
    </group>
  );
}
