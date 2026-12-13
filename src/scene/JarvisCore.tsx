import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { sceneState } from "./sceneState";

const RING_COUNT = 3;

/**
 * The background core: a JARVIS-style reactor heart in ember, not blue.
 * An inner sphere pulses like a heartbeat, a wireframe shell and three rings
 * turn at different rates, and a dust halo catches the light. It leans toward
 * the pointer and surges on a tap or click, so it reacts to the reader.
 * All of it is one small group — a few hundred vertices, no per-frame React.
 */
export default function JarvisCore() {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const shell = useRef<THREE.Mesh>(null);
  const rings = useRef<Array<THREE.Mesh | null>>([]);
  const light = useRef<THREE.PointLight>(null);
  const halo = useRef<THREE.Mesh>(null);
  const dust = useRef<THREE.Points>(null);
  const pulse = useRef(0);
  // 1 in the intro and outro, drawn back while the reading chapters pass over
  // it, so body copy never has to compete with the glow.
  const presence = useRef(1);

  // Evenly spread points on a shell, so the halo looks like dust, not a star.
  const cloud = useMemo(() => {
    const count = 220;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const radius = 1.75 + Math.random() * 0.85;
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi);
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    return positions;
  }, []);

  // One gesture = one surge. Listening on the window keeps the canvas
  // pointer-events-none, so the page stays clickable.
  useEffect(() => {
    const onPress = () => {
      pulse.current = 1;
    };
    window.addEventListener("pointerdown", onPress);
    return () => window.removeEventListener("pointerdown", onPress);
  }, []);

  useFrame(({ camera, clock }) => {
    const t = clock.elapsedTime;
    const beat = 0.5 + 0.5 * Math.sin(t * 1.6 + Math.sin(t * 0.4));
    pulse.current *= 0.94;
    const surge = pulse.current;

    const p = sceneState.progress;
    const presenceTarget = p < 0.18 || p > 0.8 ? 1 : 0.22;
    presence.current += (presenceTarget - presence.current) * 0.04;
    const level = presence.current;

    if (group.current) {
      // Keep the same apparent size while the camera flies its scroll path,
      // so the core never swells behind the reading column.
      const distance = camera.position.distanceTo(group.current.position);
      const targetScale = THREE.MathUtils.clamp(distance * 0.105, 1, 2.4);
      const nextScale =
        group.current.scale.x +
        (targetScale - group.current.scale.x) * 0.05;
      group.current.scale.setScalar(nextScale);

      // Idle drift plus a slow turn toward the cursor.
      const targetY = sceneState.pointer.x * 0.32 + sceneState.orbit.x * 0.5;
      const targetX = sceneState.pointer.y * 0.2 + sceneState.orbit.y * 0.3;
      group.current.rotation.y += (targetY - group.current.rotation.y) * 0.035 + 0.0014;
      group.current.rotation.x += (targetX - group.current.rotation.x) * 0.035;
      group.current.position.y = 0.25 + Math.sin(t * 0.45) * 0.07;
    }

    if (core.current) {
      const material = core.current.material as THREE.MeshStandardMaterial;
      material.emissiveIntensity = (0.8 + beat * 0.4 + surge * 2) * level;
      core.current.scale.setScalar(1 + surge * 0.09 + beat * 0.015);
      core.current.rotation.y = t * 0.12;
    }

    if (shell.current) {
      shell.current.rotation.y = -t * 0.055;
      shell.current.rotation.x = t * 0.035;
      const shellMaterial = shell.current.material as THREE.MeshBasicMaterial;
      shellMaterial.opacity = 0.14 * level;
    }

    if (halo.current) {
      const material = halo.current.material as THREE.MeshBasicMaterial;
      material.opacity = (0.03 + beat * 0.02 + surge * 0.06) * level;
      halo.current.scale.setScalar(1 + beat * 0.02 + surge * 0.06);
    }

    rings.current.forEach((ring, index) => {
      if (!ring) return;
      const direction = index % 2 === 0 ? 1 : -1;
      ring.rotation.z = t * (0.09 + index * 0.06) * direction;
      ring.rotation.x = Math.PI / 2 + Math.sin(t * 0.22 + index * 1.7) * 0.26;
      const material = ring.material as THREE.MeshBasicMaterial;
      material.opacity = (0.16 + beat * 0.07 + surge * 0.26) * level;
    });

    if (light.current) {
      light.current.intensity = (3.5 + beat * 1.8 + surge * 12) * level;
    }

    if (dust.current) {
      dust.current.rotation.y = -t * 0.02;
      dust.current.rotation.z = Math.sin(t * 0.1) * 0.08;
      const dustMaterial = dust.current.material as THREE.PointsMaterial;
      dustMaterial.opacity = 0.34 * level;
    }
  });

  return (
    <group ref={group} position={[2.1, 0.35, -4.6]} scale={1.5}>
      {/* Reactor heart */}
      <mesh ref={core}>
        <sphereGeometry args={[0.52, 32, 32]} />
        <meshStandardMaterial
          color="#160b07"
          emissive="#ff5c2b"
          emissiveIntensity={1.6}
          roughness={0.25}
          metalness={0.9}
          toneMapped={false}
          fog={false}
        />
      </mesh>

      {/* Wireframe shell around the heart */}
      <mesh ref={shell}>
        <icosahedronGeometry args={[1.02, 1]} />
        <meshBasicMaterial
          color="#ff5c2b"
          wireframe
          transparent
          opacity={0.14}
          depthWrite={false}
          toneMapped={false}
          fog={false}
        />
      </mesh>

      {/* Three orbital rings, each on its own axis */}
      {Array.from({ length: RING_COUNT }, (_, index) => (
        <mesh
          key={index}
          ref={(mesh) => {
            rings.current[index] = mesh;
          }}
          rotation={[Math.PI / 2 + index * 0.4, index * 0.6, 0]}
        >
          <torusGeometry args={[1.4 + index * 0.14, 0.0065, 6, 128]} />
          <meshBasicMaterial
            color={index === 1 ? "#ff8a5c" : "#ff5c2b"}
            transparent
            opacity={0.16}
            depthWrite={false}
            toneMapped={false}
            fog={false}
          />
        </mesh>
      ))}

      {/* Glow shell — additive, so it reads as light not geometry */}
      <mesh ref={halo}>
        <sphereGeometry args={[1.55, 24, 24]} />
        <meshBasicMaterial
          color="#ff5c2b"
          transparent
          opacity={0.035}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.BackSide}
          toneMapped={false}
          fog={false}
        />
      </mesh>

      {/* Dust halo */}
      <points ref={dust}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[cloud, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#ff8a5c"
          size={0.028}
          transparent
          opacity={0.34}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          sizeAttenuation
          toneMapped={false}
          fog={false}
        />
      </points>

      <pointLight
        ref={light}
        color="#ff5c2b"
        intensity={8}
        distance={16}
        decay={2}
      />
    </group>
  );
}
