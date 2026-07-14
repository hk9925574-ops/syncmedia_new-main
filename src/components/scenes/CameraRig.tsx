"use client";
import React from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { TOTAL_SCENES } from "@/components/effects/useActiveSceneIndex";

export default function CameraRig() {
  const { camera, pointer } = useThree();
  const v = new THREE.Vector3();
  const target = new THREE.Vector3();
  const lastScrollY = React.useRef(typeof window !== "undefined" ? window.scrollY : 0);
  const lightRef = React.useRef<THREE.SpotLight>(null);
  const targetRef = React.useRef<THREE.Object3D>(null);

  useFrame((_, delta) => {
    // Calculate scroll velocity
    const currentScrollY = window.scrollY;
    const velocity = Math.abs(currentScrollY - lastScrollY.current);
    lastScrollY.current = currentScrollY;

    // Scroll offset (0 to 1), measured against just the 9-scene story block
    // (see useActiveSceneIndex.ts) so the camera finishes its travel exactly
    // at scene 9 and holds there — instead of still slowly advancing while
    // the visitor scrolls through the Work/Contact sections that follow.
    const storyHeight = (TOTAL_SCENES - 1) * window.innerHeight;
    const offset = storyHeight > 0 ? Math.min(1, window.scrollY / storyHeight) : 0;

    // The total distance we travel is along the Z axis, e.g. from 0 to -200
    const totalZ = -200;
    const targetZ = offset * totalZ;
    
    // Add some cinematic wobble and panning based on scroll and pointer
    const wobbleX = Math.sin(offset * Math.PI * 4) * 2;
    const wobbleY = Math.cos(offset * Math.PI * 4) * 1;
    
    // Smoothly interpolate camera position
    v.set(wobbleX + pointer.x * 2, 1 + wobbleY + pointer.y * 2, targetZ + 5);
    camera.position.lerp(v, 4 * delta);
    
    // Look slightly ahead on the path
    target.set(0, 1, targetZ - 10);
    
    // Extract current rotation
    const currentRot = new THREE.Quaternion().copy(camera.quaternion);
    
    // Calculate target rotation
    camera.lookAt(target);
    const targetRot = new THREE.Quaternion().copy(camera.quaternion);
    
    // Slerp back and apply
    camera.quaternion.copy(currentRot).slerp(targetRot, 4 * delta);
    
    // Warp speed effect: increase FOV based on scroll velocity
    const baseFov = 45;
    const targetFov = baseFov + Math.min(40, velocity * 0.3); // max +40 degrees
    const pCam = camera as THREE.PerspectiveCamera;
    pCam.fov = THREE.MathUtils.lerp(pCam.fov, targetFov, delta * 3);
    pCam.updateProjectionMatrix();

    // Mouse Spotlight
    if (lightRef.current && targetRef.current) {
      // Position light near camera but offset by mouse
      lightRef.current.position.copy(camera.position);
      lightRef.current.position.x += pointer.x * 2;
      lightRef.current.position.y += pointer.y * 2;

      // Target light slightly ahead of where the camera is looking, offset by mouse
      targetRef.current.position.copy(target);
      targetRef.current.position.x += pointer.x * 5;
      targetRef.current.position.y += pointer.y * 5;
    }
  });
  
  return (
    <>
      <spotLight 
        ref={lightRef} 
        intensity={20} 
        distance={40} 
        angle={0.4} 
        penumbra={1} 
        color="#ffffff" 
        target={targetRef.current || undefined}
      />
      <object3D ref={targetRef} />
    </>
  );
}
