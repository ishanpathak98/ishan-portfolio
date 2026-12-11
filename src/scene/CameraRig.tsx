import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { clamp } from "./helpers";
import { sceneState } from "./sceneState";

type Keyframe = {
  at: number;
  position: [number, number, number];
  look: [number, number, number];
  fov: number;
};

/**
 * Camera path: one keyframe per chapter, scrubbed by scroll.
 * Six chapters — hero, pipeline, console, experience, projects, contact — so
 * the console chapter pulls back to a calm wide shot behind the HUD panel.
 */
const PATH: Keyframe[] = [
  { at: 0.0, position: [0, 0.4, 9.6], look: [0, 0, 0], fov: 42 },
  { at: 0.15, position: [0.5, 1.1, 7.4], look: [0, 0.15, 0], fov: 44 },
  { at: 0.3, position: [0.2, 0.5, 6.0], look: [0, 0.1, 0], fov: 46 },
  { at: 0.4, position: [0.4, -0.1, 8.6], look: [0, 0, 0], fov: 40 },
  { at: 0.58, position: [-2.9, 0.9, 5.2], look: [-0.5, 0.1, 0], fov: 44 },
  { at: 0.74, position: [2.7, -0.7, 5.4], look: [0.3, -0.2, 0], fov: 44 },
  { at: 0.9, position: [0.4, -0.1, 8.4], look: [0, 0, 0], fov: 40 },
  { at: 1.0, position: [0, 0, 10.2], look: [0, 0, 0], fov: 38 },
];

const desired = new THREE.Vector3();
const look = new THREE.Vector3();
const targetLook = new THREE.Vector3();

export default function CameraRig() {
  const { camera, size } = useThree();
  const lookRef = useRef(new THREE.Vector3(0, 0, 0));
  const fovRef = useRef(PATH[0].fov);
  // Smoothed pointer and roll, so the camera never snaps to a raw event.
  const pointer = useRef({ x: 0, y: 0 });
  const roll = useRef(0);

  const keys = useMemo(() => PATH, []);

  useFrame(() => {
    const p = clamp(sceneState.progress);

    let a = keys[0];
    let b = keys[keys.length - 1];
    for (let i = 0; i < keys.length - 1; i += 1) {
      if (p >= keys[i].at && p <= keys[i + 1].at) {
        a = keys[i];
        b = keys[i + 1];
        break;
      }
    }

    const span = b.at - a.at || 1;
    const t = clamp((p - a.at) / span);
    // Ease the segment so chapter transitions settle rather than slide.
    const eased = t * t * (3 - 2 * t);

    desired.set(
      a.position[0] + (b.position[0] - a.position[0]) * eased,
      a.position[1] + (b.position[1] - a.position[1]) * eased,
      a.position[2] + (b.position[2] - a.position[2]) * eased
    );
    targetLook.set(
      a.look[0] + (b.look[0] - a.look[0]) * eased,
      a.look[1] + (b.look[1] - a.look[1]) * eased,
      a.look[2] + (b.look[2] - a.look[2]) * eased
    );
    fovRef.current = a.fov + (b.fov - a.fov) * eased;

    // Pointer parallax — desktop only. Damped, then applied to both the
    // camera and its look point, so the scene turns toward the cursor.
    const damp = 0.05;
    pointer.current.x += (sceneState.pointer.x - pointer.current.x) * damp;
    pointer.current.y += (sceneState.pointer.y - pointer.current.y) * damp;
    const px = pointer.current.x;
    const py = pointer.current.y;

    if (size.width >= 768) {
      desired.x += px * 0.95;
      desired.y -= py * 0.62;
      targetLook.x += px * 0.3;
      targetLook.y -= py * 0.22;
    }

    // Touch orbit with inertia.
    sceneState.orbit.x += sceneState.orbitVel.x;
    sceneState.orbit.y += sceneState.orbitVel.y;
    sceneState.orbitVel.x *= 0.93;
    sceneState.orbitVel.y *= 0.93;
    sceneState.orbit.x = clamp(sceneState.orbit.x, -0.9, 0.9);
    sceneState.orbit.y = clamp(sceneState.orbit.y, -0.5, 0.5);

    desired.x += sceneState.orbit.x * 2.4 + sceneState.tilt.x * 0.5;
    desired.y += sceneState.orbit.y * 1.6 + sceneState.tilt.y * 0.35;

    camera.position.lerp(desired, 0.09);

    look.copy(lookRef.current).lerp(targetLook, 0.1);
    lookRef.current.copy(look);
    camera.lookAt(look);

    // A slight roll away from the cursor sells the 2.5D move without tilting
    // the horizon enough to be noticed as a tilt.
    const rollTarget = size.width >= 768 ? -px * 0.028 : 0;
    roll.current += (rollTarget - roll.current) * 0.06;
    camera.rotation.z = roll.current;

    const perspective = camera as THREE.PerspectiveCamera;
    perspective.fov += (fovRef.current - perspective.fov) * 0.08;
    perspective.updateProjectionMatrix();
  });

  return null;
}
