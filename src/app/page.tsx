"use client";

import dynamic from "next/dynamic";
const GlobalScene = dynamic(() => import("@/components/GlobalScene"), { ssr: false });
import Navbar from "@/components/navbar/Navbar";
import SideNav from "@/components/navbar/SideNav";
import LoadingScreen from "@/components/effects/LoadingScreen";
import ContactForm from "@/components/contact/ContactForm";

export default function Home() {
  return (
    <main className="relative w-screen bg-transparent">
      <LoadingScreen />
      <Navbar />
      <SideNav />
      <GlobalScene />
      
      {/* Contact Section - Appears after the 3D scroll finishes */}
      <section className="relative z-20 w-full min-h-screen bg-theme-void flex flex-col items-center justify-center py-32">
        <div className="max-w-4xl mx-auto px-6 w-full flex flex-col items-center">
          <h2 className="text-5xl font-light text-white tracking-widest mb-6 text-center">GET IN TOUCH</h2>
          <p className="text-white/60 tracking-widest text-sm uppercase mb-16 text-center max-w-lg">
            Ready to measure your cross-media performance? Request a demo of the Sync Media platform today.
          </p>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
