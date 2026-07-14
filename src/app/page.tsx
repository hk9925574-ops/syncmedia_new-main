"use client";

import dynamic from "next/dynamic";
const GlobalScene = dynamic(() => import("@/components/GlobalScene"), { ssr: false });
import Navbar from "@/components/navbar/Navbar";
import SideNav from "@/components/navbar/SideNav";
import LoadingScreen from "@/components/effects/LoadingScreen";

export default function Home() {
  return (
    <main className="relative w-screen bg-transparent">
      <LoadingScreen />
      <Navbar />
      <SideNav />
      <GlobalScene />
    </main>
  );
}
