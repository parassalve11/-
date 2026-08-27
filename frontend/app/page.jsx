"use client";

import dynamic from "next/dynamic";

const Application = dynamic(() => import("../src/Application"), {
  ssr: false,
  loading: () => <main className="grid min-h-screen place-items-center bg-background text-sm text-muted-foreground">Loading Swasthya AI…</main>,
});

export default function HomePage() {
  return <Application />;
}
