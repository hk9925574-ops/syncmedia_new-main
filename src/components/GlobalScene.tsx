"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";
import { theme } from "@/lib/theme";
import CameraRig from "./scenes/CameraRig";
import { useStoryScroll, TOTAL_SCENES } from "./effects/useActiveSceneIndex";
import { motion } from "framer-motion";
import { EffectComposer, Bloom, Vignette, Noise } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import Particles from "./effects/Particles";
import TextReveal from "./effects/TextReveal";

import Scene1Portal from "./scenes/Scene1Portal";
import Scene2Universe from "./scenes/Scene2Universe";
import Scene3Assembly from "./scenes/Scene3Assembly";
import Scene4Brand from "./scenes/Scene4Brand";
import Scene5Services from "./scenes/Scene5Services";
import Scene6Portfolio from "./scenes/Scene6Portfolio";
import Scene7Clients from "./scenes/Scene7Clients";
import Scene8Command from "./scenes/Scene8Command";
import Scene9Analytics from "./scenes/Scene9Analytics";
import Scene10Measurement from "./scenes/Scene10Measurement";
import Scene11Solutions from "./scenes/Scene11Solutions";

// Index must match z-order (0, -20, -40 ... -200) used by CameraRig.
const SCENES = [
  Scene1Portal,
  Scene2Universe,
  Scene3Assembly,
  Scene4Brand,
  Scene5Services,
  Scene6Portfolio,
  Scene7Clients,
  Scene8Command,
  Scene9Analytics,
  Scene10Measurement,
  Scene11Solutions,
];

// How many scenes ahead/behind the active one stay mounted. 2 keeps a
// 5-scene window alive so nothing pops in/out inside the fogExp2 falloff
// range - only scenes far enough away to already be fully fogged out (and
// not yet scrolled near) are unmounted.
const MOUNT_BUFFER = 2;

export default function GlobalScene() {
  const { activeIndex, isPastStory } = useStoryScroll();

  return (
    <>
      {/* Fades out and stops taking pointer/paint once scrolled into
          Work/Contact, so scene 9's floating dashboard (or any other 3D
          overlay) can never bleed on top of that HTML content. */}
      <div
        className="fixed inset-0 w-screen h-screen bg-theme-void z-0 transition-opacity duration-500"
        style={{
          opacity: isPastStory ? 0 : 1,
          pointerEvents: isPastStory ? "none" : "auto",
        }}
      >
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 1, 5], fov: 45, near: 0.1, far: 50 }}
          gl={{ toneMapping: THREE.ACESFilmicToneMapping, powerPreference: "high-performance", antialias: false }}
        >
          <color attach="background" args={[theme.void]} />
          <fogExp2 attach="fog" args={[theme.void, 0.025]} />

          <ambientLight intensity={0.2} />

          {/* Environment gets its own Suspense boundary so the HDR fetch
              can't block the scenes below from mounting on first paint.
              Materials that read the env map (MeshTransmissionMaterial etc.)
              simply pick it up reactively once it resolves. */}
          <Suspense fallback={null}>
            <Environment preset="studio" environmentIntensity={0.8} />
          </Suspense>

          <Suspense fallback={null}>
            {/* 3D SCENES SPATIAL DISTRIBUTION - only scenes within
                MOUNT_BUFFER of the camera's current scene are mounted, so
                entering the site renders ~3 scenes instead of all 9. */}
            {SCENES.map((SceneComponent, index) => {
              const isMounted = !isPastStory && Math.abs(index - activeIndex) <= MOUNT_BUFFER;
              if (!isMounted) return null;
              return <SceneComponent key={index} />;
            })}

            {/* INTERACTIVE STARFIELD */}
            <Particles count={2000} />

            {/* DRIVES CAMERA ALONG Z-AXIS USING WINDOW SCROLL */}
            <CameraRig />
          </Suspense>

          <EffectComposer multisampling={4}>
            <Bloom 
              luminanceThreshold={0.2} 
              mipmapBlur 
              intensity={1.2} 
            />
            <Noise opacity={0.05} />
            <Vignette eskil={false} offset={0.1} darkness={1.1} />
          </EffectComposer>
        </Canvas>
      </div>

      {/* NORMAL HTML SCROLLING CONTAINER OVERLAY */}
      <div className="relative z-10 w-full pointer-events-none">
        <div style={{ height: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <TextReveal text="SYNC MEDIA" className="text-7xl font-bold tracking-tight text-white/90 drop-shadow-2xl mix-blend-plus-lighter pointer-events-auto" />
        </div>
        <div style={{ height: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="text-center pointer-events-auto">
            <TextReveal text="DIGITAL UNIVERSE" className="text-5xl font-light text-white/80 tracking-widest" />
            <p className="mt-4 text-theme-champagne/70 uppercase tracking-[0.2em] text-sm">Beyond Boundaries</p>
          </div>
        </div>
        <div style={{ height: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <TextReveal text="PRODUCTION ASSEMBLED" className="text-5xl font-light text-white/80 tracking-widest pointer-events-auto" />
        </div>
        <div style={{ height: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <TextReveal text="BRAND SHOWCASE" className="text-5xl font-light text-white/80 tracking-widest pointer-events-auto" />
        </div>
        <div style={{ height: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <TextReveal text="SERVICES" className="text-5xl font-light text-white/80 tracking-widest pointer-events-auto" />
        </div>
        <div style={{ height: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <TextReveal text="WORLDS" className="text-5xl font-light text-white/80 tracking-widest pointer-events-auto" />
        </div>
        <div style={{ height: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <TextReveal text="CLIENTS" className="text-5xl font-light text-white/80 tracking-widest pointer-events-auto" />
        </div>
        
        {/* PREMIUM SCENE 8 COMMAND CENTER WITH ANIMATION */}
        <div style={{ height: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
          <motion.div 
            initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center pointer-events-auto"
          >
            <h2 className="text-6xl font-light text-white tracking-widest mb-8 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">COMMAND CENTER</h2>
            <button className="px-8 py-4 bg-theme-ember text-white tracking-[0.2em] text-sm hover:bg-white hover:text-black transition-all duration-500 shadow-[0_0_20px_-5px_rgba(255,106,61,0.6)] hover:shadow-[0_0_35px_5px_rgba(255,255,255,0.8)] rounded-sm">
              INITIATE SEQUENCE
            </button>
          </motion.div>
        </div>

        {/* PREMIUM SCENE 9 CROSS-MEDIA ANALYTICS WITH ANIMATION */}
        <div style={{ height: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl font-light tracking-widest pointer-events-auto bg-gradient-to-r from-theme-paper via-theme-violet to-theme-ember bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(157,114,255,0.4)]"
          >
            CROSS-MEDIA ANALYTICS
          </motion.h2>
        </div>

        {/* SCENE 10 WHAT SYNC MEASURES */}
        <div style={{ height: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <TextReveal text="WHAT WE MEASURE" className="text-5xl font-light text-white/80 tracking-widest pointer-events-auto" />
        </div>

        {/* SCENE 11 SOLUTIONS */}
        <div style={{ height: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <TextReveal text="SOLUTIONS" className="text-5xl font-light text-white/80 tracking-widest pointer-events-auto" />
        </div>
      </div>
    </>
  );
}
