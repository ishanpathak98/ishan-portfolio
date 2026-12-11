/**
 * Mutable bridge between DOM scroll/pointer input and the WebGL scene.
 * Deliberately not React state: it is written every frame and read inside
 * useFrame, so re-rendering on it would be waste.
 */
export const sceneState = {
  /** Whole-page scroll progress, 0 at the top, 1 at the bottom. */
  progress: 0,
  /** Normalised pointer position, -1..1 on each axis (fine pointers only). */
  pointer: { x: 0, y: 0 },
  /** Touch-drag orbit offset in radians-ish units, with decay velocity. */
  orbit: { x: 0, y: 0 },
  orbitVel: { x: 0, y: 0 },
  /** DeviceOrientation tilt, already clamped. */
  tilt: { x: 0, y: 0 },
  /** True when the user asked for reduced motion. */
  reduced: false,
  /**
   * Scroll window of the console chapter, as page fractions. Console writes
   * these once it is laid out, so the pipeline model lights up over that
   * chapter and nowhere else, whatever the page height.
   */
  pipelineWindow: { start: 0.12, end: 0.4 },
};
