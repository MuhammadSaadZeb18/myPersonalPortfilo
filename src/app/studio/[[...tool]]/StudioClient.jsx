"use client";

import dynamic from "next/dynamic";

const Studio = dynamic(() => import("./StudioRoot"), {
  ssr: false,
  loading: () => <p style={{ padding: 24, font: "16px sans-serif" }}>Loading portfolio editor…</p>,
});

export default function StudioClient() {
  return <div style={{ position: "fixed", inset: 0, height: "100dvh", overflow: "auto", fontSize: 16 }}><Studio /></div>;
}
