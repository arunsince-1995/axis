"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { Toaster } from "sonner";

export default function SiteEffects() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, duration: 1.5, autoRaf: true, anchors: true });
    window.__lenis = lenis;
    return () => {
      window.__lenis = null;
      lenis.destroy();
    };
  }, []);

  return (
    <Toaster position="bottom-right" theme="dark"
      toastOptions={{ style: { background: "#0A0A0A", border: "1px solid #373D42", color: "#fff", borderRadius: "0" } }}
    />
  );
}
