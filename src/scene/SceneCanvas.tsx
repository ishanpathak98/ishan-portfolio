import { useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { Preload } from "@react-three/drei";
import Lattice from "./Lattice";
import JarvisCore from "./JarvisCore";
import PipelineScene from "./PipelineScene";
import CameraRig from "./CameraRig";

type SceneCanvasProps = {
  lowPower: boolean;
  dprMax: number;
};

export default function SceneCanvas({ lowPower, dprMax }: SceneCanvasProps) {
  // A canvas mounted while the tab is hidden measures 0x0 and R3F keeps the
  // default drawing buffer. Nudge the measurement when the tab returns.
  useEffect(() => {
    const nudge = () => window.dispatchEvent(new Event("resize"));
    const onVisible = () => {
      if (document.visibilityState === "visible") nudge();
    };
    const raf = requestAnimationFrame(nudge);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  return (
    <Canvas
      dpr={[1, dprMax]}
      camera={{ position: [0, 0.4, 9.6], fov: 42, near: 0.1, far: 60 }}
      gl={{
        antialias: !lowPower,
        powerPreference: "high-performance",
        alpha: false,
      }}
      onCreated={({ gl }) => {
        gl.setClearColor("#0a0a0a", 1);
      }}
    >
      <color attach="background" args={["#0a0a0a"]} />
      <fogExp2 attach="fog" args={["#0a0a0a", 0.075]} />

      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 6, 5]} intensity={0.65} color="#f4f1ea" />
      <pointLight
        position={[-4, -1.5, 3]}
        intensity={12}
        color="#ff5c2b"
        distance={16}
        decay={2}
      />

      <Lattice lowPower={lowPower} />
      <JarvisCore />
      <PipelineScene />
      <CameraRig />
      <Preload all />
    </Canvas>
  );
}
