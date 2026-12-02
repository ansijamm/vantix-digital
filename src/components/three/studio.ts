import * as THREE from "three";

/**
 * Studio lighting for the 3D emblem.
 *
 * Polished metal shows whatever surrounds it, so instead of loading a photo
 * (HDR file) we build a small dark studio with soft light panels in code and
 * let the emblem reflect that. Nothing is downloaded.
 */

function buildStudio(): THREE.Scene {
  const studio = new THREE.Scene();

  const room = new THREE.Mesh(
    new THREE.BoxGeometry(30, 30, 30),
    new THREE.MeshBasicMaterial({ color: 0x050506, side: THREE.BackSide }),
  );
  studio.add(room);

  const softbox = (width: number, height: number, position: [number, number, number], intensity: number) => {
    const material = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
    material.color.setScalar(intensity);
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(width, height), material);
    panel.position.set(...position);
    panel.lookAt(0, 0, 0);
    studio.add(panel);
  };

  softbox(10, 4, [0, 9, 3], 8); // overhead key
  softbox(1.6, 14, [-9, 1, 4], 11); // tall strip, left
  softbox(1.4, 14, [9, -1, -3], 6); // tall strip, right rear
  softbox(7, 1.2, [0, -7, 6], 2.4); // low fill
  softbox(26, 16, [0, 2, 14], 0.95); // broad, dim wall behind the camera: gives the faces their silver
  softbox(9, 9, [-5, 5, 11], 3.2); // large soft source, front left
  softbox(5, 10, [7, 0, 10], 1.8); // gentle front right, keeps the shadow side readable

  return studio;
}

/** Renders the studio once into a reflection map and applies it to the scene. */
export function applyStudioEnvironment(renderer: THREE.WebGLRenderer, scene: THREE.Scene): void {
  const generator = new THREE.PMREMGenerator(renderer);
  const studio = buildStudio();
  scene.environment = generator.fromScene(studio, 0.035).texture;

  studio.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      object.geometry.dispose();
      (object.material as THREE.Material).dispose();
    }
  });
  generator.dispose();
}
