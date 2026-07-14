"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { ChromaticAberration } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";

export default function VelocityAberration() {
  const aberrationRef = useRef<any>(null);
  const lastScrollY = useRef(typeof window !== "undefined" ? window.scrollY : 0);
  const currentOffset = useRef(new THREE.Vector2(0, 0));

  useFrame((_, delta) => {
    const currentY = window.scrollY;
    const velocity = Math.abs(currentY - lastScrollY.current);
    lastScrollY.current = currentY;

    // Target offset based on velocity
    const targetOffset = Math.min(0.015, velocity * 0.0001);
    
    // Smoothly interpolate the offset for a lingering glitch effect
    currentOffset.current.x = THREE.MathUtils.lerp(currentOffset.current.x, targetOffset, delta * 10);
    currentOffset.current.y = THREE.MathUtils.lerp(currentOffset.current.y, targetOffset, delta * 10);

    if (aberrationRef.current && aberrationRef.current.offset) {
      aberrationRef.current.offset.x = currentOffset.current.x;
      aberrationRef.current.offset.y = currentOffset.current.y;
    }
  });

  return (
    <ChromaticAberration
      ref={aberrationRef}
      blendFunction={BlendFunction.NORMAL}
    />
  );
}
