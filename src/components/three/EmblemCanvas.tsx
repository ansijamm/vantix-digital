"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { EmblemScene } from "./EmblemScene";
import { applyStudioEnvironment } from "./studio";

/**
 * WebGL canvas for the hero emblem.
 * Rendering pauses while the hero is off screen or the tab is hidden.
 */
export default function EmblemCanvas({ onReady }: { onReady: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const element = wrap.current;
    if (!element) return;

    let inView = true;
    const update = () => setActive(inView && !document.hidden);

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        update();
      },
      { threshold: 0 },
    );
    observer.observe(element);
    document.addEventListener("visibilitychange", update);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <div ref={wrap} className="h-full w-full">
      <Canvas
        dpr={[1, 1.75]}
        frameloop={active ? "always" : "never"}
        camera={{ fov: 26, position: [0, 0, 10], near: 0.1, far: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ pointerEvents: "none" }}
        onCreated={({ gl, scene }) => applyStudioEnvironment(gl, scene)}
      >
        <Suspense fallback={null}>
          <EmblemScene onReady={onReady} />
        </Suspense>
      </Canvas>
    </div>
  );
}
