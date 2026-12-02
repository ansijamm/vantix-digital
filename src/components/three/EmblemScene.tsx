"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { heroState } from "@/lib/scroll";

/**
 * The 3D emblem is extruded from this SVG file. Replace the file and the 3D
 * emblem follows, as long as the new file is drawn with filled paths.
 */
const EMBLEM_URL = "/brand/vantlix-digital-emblem-white.svg";

/** Size of the emblem in scene units (the camera sees about 4.6 units of height). */
const EMBLEM_SIZE = 3.8;

/* ---------- Fine dust drifting behind the emblem ---------- */

const DUST_COUNT = 150;
const DUST = (() => {
  // Small deterministic generator so the dust is identical on every visit.
  let seed = 20261201;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  const positions = new Float32Array(DUST_COUNT * 3);
  for (let i = 0; i < DUST_COUNT; i += 1) {
    positions[i * 3] = (random() - 0.5) * 9;
    positions[i * 3 + 1] = (random() - 0.5) * 6;
    positions[i * 3 + 2] = -1.5 - random() * 5;
  }
  return positions;
})();

/* ---------- Scene ---------- */

export function EmblemScene({ onReady }: { onReady: () => void }) {
  const svg = useLoader(SVGLoader, EMBLEM_URL);

  const { geometry, scale } = useMemo(() => {
    const shapes = svg.paths.flatMap((path) => path.toShapes());
    const extruded = new THREE.ExtrudeGeometry(shapes, {
      depth: 15,
      bevelEnabled: true,
      bevelThickness: 1.5,
      bevelSize: 1.1,
      bevelOffset: -1.1,
      bevelSegments: 4,
      curveSegments: 16,
    });
    extruded.computeBoundingBox();
    const box = extruded.boundingBox ?? new THREE.Box3();
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    extruded.translate(-center.x, -center.y, -center.z);
    return { geometry: extruded, scale: EMBLEM_SIZE / Math.max(size.x, size.y, 1) };
  }, [svg]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  const group = useRef<THREE.Group>(null);
  const dust = useRef<THREE.Points>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const intro = useRef(0);
  const frames = useRef(0);

  // Follow the cursor anywhere on the page, not only over the canvas.
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // Start turned away so the emblem sweeps into place.
  useLayoutEffect(() => {
    if (group.current) group.current.rotation.y = -1.7;
  }, []);

  useFrame((state, delta) => {
    const emblem = group.current;
    if (!emblem) return;

    const dt = Math.min(delta, 0.05);
    intro.current = Math.min(1, intro.current + dt / 2.4);
    const eased = 1 - Math.pow(1 - intro.current, 4);

    const time = state.clock.elapsedTime;
    const scroll = heroState.scroll;

    const targetY = Math.sin(time * 0.32) * 0.36 + pointer.current.x * 0.3 + scroll * 1.5 - (1 - eased) * 1.7;
    const targetX = pointer.current.y * 0.14 + Math.sin(time * 0.45) * 0.04 - 0.05;

    emblem.rotation.y = THREE.MathUtils.damp(emblem.rotation.y, targetY, 4, dt);
    emblem.rotation.x = THREE.MathUtils.damp(emblem.rotation.x, targetX, 4, dt);
    emblem.position.y = Math.sin(time * 0.7) * 0.07 - scroll * 0.4;

    const size = scale * (0.84 + 0.16 * eased) * (1 - scroll * 0.14);
    // Negative Y flips the SVG coordinate system (y grows downward) the right way up.
    emblem.scale.set(size, -size, size);

    // Turn the studio lights slowly around the emblem so highlights travel across the metal.
    state.scene.environmentRotation.y = Math.sin(time * 0.24) * 0.9 + scroll * 1.2;

    if (dust.current) {
      dust.current.rotation.y = time * 0.02 + pointer.current.x * 0.04;
      dust.current.position.y = scroll * 1.2;
    }

    // Tell the page the first real frames are on screen so it can fade the canvas in.
    frames.current += 1;
    if (frames.current === 2) onReady();
  });

  return (
    <>
      <directionalLight position={[4, 6, 6]} intensity={1.5} />
      <directionalLight position={[-6, -2, 3]} intensity={0.45} color="#b6bcc8" />

      <group ref={group}>
        <mesh geometry={geometry}>
          <meshStandardMaterial color="#dcdee2" metalness={1} roughness={0.2} envMapIntensity={1.25} />
        </mesh>
      </group>

      <points ref={dust}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[DUST, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.03} color="#d7d9dd" transparent opacity={0.5} sizeAttenuation depthWrite={false} />
      </points>
    </>
  );
}
