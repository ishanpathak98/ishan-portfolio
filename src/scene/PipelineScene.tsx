import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import { clamp, smoothstep } from "./helpers";
import { sceneState } from "./sceneState";

const STAGE_COUNT = 5;
const FLOW_COUNT = 18;

/**
 * Chapter 02: commit → build → scan → deploy → observe.
 * Each ring lights as scroll passes its stage; particles travel the curve.
 */
export default function PipelineScene() {
  const group = useRef<THREE.Group>(null);
  const rings = useRef<Array<THREE.Mesh | null>>([]);
  const cores = useRef<Array<THREE.Mesh | null>>([]);
  const flow = useRef<THREE.InstancedMesh>(null);

  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-3.1, -0.5, 0.2),
        new THREE.Vector3(-1.55, 0.55, 0),
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(1.55, -0.5, 0.1),
        new THREE.Vector3(3.1, 0.4, 0),
      ]),
    []
  );

  const linePoints = useMemo(
    () => curve.getSpacedPoints(90).map((v) => v.clone()),
    [curve]
  );

  const stagePoints = useMemo(
    () =>
      Array.from({ length: STAGE_COUNT }, (_, index) =>
        curve.getPointAt(index / (STAGE_COUNT - 1))
      ),
    [curve]
  );

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(({ clock }) => {
    const p = sceneState.progress;
    // Only while the console chapter (where the stages are read) is on screen.
    const { start, end } = sceneState.pipelineWindow;
    const reveal =
      smoothstep(start, start + 0.06, p) * (1 - smoothstep(end - 0.06, end, p));

    if (group.current) {
      group.current.visible = reveal > 0.01;
      // Pointer and drag both turn the chain, damped so a fast mouse cannot
      // snap it. The pipeline leans toward the cursor, like a table model.
      const targetY =
        sceneState.orbit.x * 0.2 - 0.04 + sceneState.pointer.x * 0.14;
      const targetX = -sceneState.pointer.y * 0.07;
      group.current.rotation.y += (targetY - group.current.rotation.y) * 0.07;
      group.current.rotation.x += (targetX - group.current.rotation.x) * 0.07;
      group.current.position.y = Math.sin(clock.elapsedTime * 0.5) * 0.03;
    }

    const span = Math.max(end - start, 0.01);
    const through = clamp((p - start) / span) * STAGE_COUNT;

    rings.current.forEach((mesh, index) => {
      if (!mesh) return;
      const lit = clamp(through - index);
      const material = mesh.material as THREE.MeshStandardMaterial;
      material.emissiveIntensity = (0.3 + lit * 2.6) * reveal;
      material.opacity = reveal * (0.28 + lit * 0.72);

      const breathe = Math.sin(clock.elapsedTime * 1.6 + index) * 0.02;
      mesh.scale.setScalar(1 + breathe + lit * 0.12);
      mesh.rotation.z = clock.elapsedTime * (0.15 + lit * 0.25);

      const core = cores.current[index];
      if (core) {
        const coreMaterial = core.material as THREE.MeshStandardMaterial;
        coreMaterial.emissiveIntensity = (0.4 + lit * 3.2) * reveal;
        coreMaterial.opacity = reveal * (0.4 + lit * 0.6);
      }
    });

    const instanced = flow.current;
    if (instanced) {
      for (let i = 0; i < FLOW_COUNT; i += 1) {
        const offset = i / FLOW_COUNT;
        const t = (offset + clock.elapsedTime * 0.055) % 1;
        const position = curve.getPointAt(t);
        const scale = reveal * (0.4 + smoothedPulse(t, through / STAGE_COUNT) * 0.9);
        dummy.position.copy(position);
        dummy.scale.setScalar(Math.max(scale, 0.0001));
        dummy.updateMatrix();
        instanced.setMatrixAt(i, dummy.matrix);
      }
      instanced.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={group} visible={false}>
      <Line
        points={linePoints}
        color="#4a453f"
        lineWidth={1}
        transparent
        opacity={0.5}
        depthWrite={false}
      />

      {stagePoints.map((position, index) => (
        <group key={index} position={position}>
          <mesh
            ref={(mesh) => {
              rings.current[index] = mesh;
            }}
          >
            <torusGeometry args={[0.4, 0.012, 8, 48]} />
            <meshStandardMaterial
              color="#1b1a18"
              emissive="#ff5c2b"
              emissiveIntensity={0.3}
              roughness={0.4}
              metalness={0.2}
              transparent
              opacity={0.3}
            />
          </mesh>
          <mesh
            ref={(mesh) => {
              cores.current[index] = mesh;
            }}
          >
            <icosahedronGeometry args={[0.075, 1]} />
            <meshStandardMaterial
              color="#0f0e0d"
              emissive="#ff8a5c"
              emissiveIntensity={0.4}
              transparent
              opacity={0.4}
              toneMapped={false}
            />
          </mesh>
        </group>
      ))}

      <instancedMesh ref={flow} args={[undefined, undefined, FLOW_COUNT]} frustumCulled={false}>
        <sphereGeometry args={[0.022, 8, 8]} />
        <meshBasicMaterial color="#ff5c2b" transparent opacity={0.9} toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

/** Brightest as a particle passes the stage currently being read. */
function smoothedPulse(t: number, front: number) {
  const distance = Math.abs(t - clamp(front, 0, 1));
  return smoothstep(0.14, 0, distance);
}
