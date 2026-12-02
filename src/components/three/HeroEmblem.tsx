"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ReactNode } from "react";

// The 3D code (three.js) is loaded only in the browser, after the page is interactive.
const EmblemCanvas = dynamic(() => import("./EmblemCanvas"), { ssr: false });

/** If the 3D emblem fails for any reason, show nothing and keep the flat emblem. */
class Quiet extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/** Can this device comfortably show the 3D emblem? */
function canRender3d(): boolean {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;

  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) return false;

  try {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2");
    if (!context) return false;
    context.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

/**
 * The hero emblem. The flat SVG paints immediately; the metallic 3D version
 * fades in over it once it is ready. Devices without WebGL, with data saver on
 * or with reduced motion keep the SVG.
 */
export function HeroEmblem() {
  const [use3d, setUse3d] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const start = () => {
      if (!cancelled && canRender3d()) setUse3d(true);
    };

    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(start, { timeout: 1500 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(id);
      };
    }
    const timer = window.setTimeout(start, 500);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="relative h-full w-full">
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-1000 ${
          ready ? "opacity-0" : "opacity-100"
        }`}
      >
        <img
          src="/brand/vantlix-digital-emblem-silver.svg"
          alt=""
          width={480}
          height={480}
          className="h-[86%] w-auto drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)] [animation:float-slow_8s_ease-in-out_infinite]"
        />
      </div>

      {use3d && (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
          <Quiet>
            <EmblemCanvas onReady={() => setReady(true)} />
          </Quiet>
        </div>
      )}
    </div>
  );
}
