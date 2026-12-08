import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { mulberry32, smoothstep } from "./helpers";
import { sceneState } from "./sceneState";

type LatticeProps = { lowPower: boolean };

type LatticeData = {
  nodes: THREE.Vector3[];
  edges: Float32Array;
  colors: THREE.Color[];
};

/** Seeded grid of services joined by the pipelines that connect them. */
function buildLattice(count: number): LatticeData {
  const random = mulberry32(0x1a5e);
  const nodes: THREE.Vector3[] = [];
  const colors: THREE.Color[] = [];
  const ink = new THREE.Color("#6f6a64");
  const ember = new THREE.Color("#ff5c2b");

  // 4 x 3 x (count / 12) grid with jitter, so it reads as infra, not noise.
  const depth = Math.ceil(count / 12);
  for (let x = 0; x < 4; x += 1) {
    for (let y = 0; y < 3; y += 1) {
      for (let z = 0; z < depth; z += 1) {
        if (nodes.length >= count) break;
        if (random() < 0.18) continue; // gaps keep it from looking like a box
        nodes.push(
          new THREE.Vector3(
            (x - 1.5) * 1.05 + (random() - 0.5) * 0.5,
            (y - 1) * 0.95 + (random() - 0.5) * 0.45,
            (z - (depth - 1) / 2) * 1.0 + (random() - 0.5) * 0.5
          )
        );
        colors.push(random() < 0.12 ? ember : ink);
      }
    }
  }

  const edgePositions: number[] = [];
  let edgeCount = 0;
  for (let i = 0; i < nodes.length && edgeCount < 220; i += 1) {
    for (let j = i + 1; j < nodes.length && edgeCount < 220; j += 1) {
      const distance = nodes[i].distanceTo(nodes[j]);
      if (distance > 0.001 && distance < 1.2) {
        edgePositions.push(...nodes[i].toArray(), ...nodes[j].toArray());
        edgeCount += 1;
      }
    }
  }

  return { nodes, edges: new Float32Array(edgePositions), colors };
}

export default function Lattice({ lowPower }: LatticeProps) {
  const group = useRef<THREE.Group>(null);
  const nodesRef = useRef<THREE.InstancedMesh>(null);
  const nodeMaterial = useRef<THREE.MeshBasicMaterial>(null);
  const edgeMaterial = useRef<THREE.LineBasicMaterial>(null);

  const count = lowPower ? 48 : 96;
  const { nodes, edges, colors } = useMemo(() => buildLattice(count), [count]);

  const edgeGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(edges, 3));
    return geometry;
  }, [edges]);

  useLayoutEffect(() => {
    const mesh = nodesRef.current;
    if (!mesh) return;
    const object = new THREE.Object3D();
    nodes.forEach((position, index) => {
      object.position.copy(position);
      object.scale.setScalar(index % 11 === 0 ? 1.7 : 1);
      object.updateMatrix();
      mesh.setMatrixAt(index, object.matrix);
      mesh.setColorAt(index, colors[index]);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [nodes, colors]);

  useFrame(({ clock }) => {
    const p = sceneState.progress;
    const reveal = 1 - smoothstep(0.3, 0.52, p);

    if (nodeMaterial.current) nodeMaterial.current.opacity = 0.18 + 0.72 * reveal;
    if (edgeMaterial.current) edgeMaterial.current.opacity = 0.1 + 0.4 * reveal;

    if (!group.current) return;
    group.current.rotation.y =
      clock.elapsedTime * 0.045 +
      sceneState.pointer.x * 0.22 +
      sceneState.orbit.x * 0.35;
    group.current.rotation.x =
      -0.04 + sceneState.pointer.y * 0.1 + sceneState.orbit.y * 0.2;
    group.current.position.z = -reveal * 0.4 + (1 - reveal) * 1.6;
    group.current.scale.setScalar(0.94 + reveal * 0.06);
  });

  return (
    <group ref={group}>
      <instancedMesh
        ref={nodesRef}
        args={[undefined, undefined, nodes.length]}
        frustumCulled={false}
      >
        <icosahedronGeometry args={[0.05, 1]} />
        <meshBasicMaterial
          ref={nodeMaterial}
          vertexColors
          transparent
          toneMapped={false}
        />
      </instancedMesh>

      <lineSegments geometry={edgeGeometry} frustumCulled={false}>
        <lineBasicMaterial
          ref={edgeMaterial}
          color="#3a3733"
          transparent
          opacity={0.45}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}
