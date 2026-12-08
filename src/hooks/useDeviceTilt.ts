import { useEffect, useState } from "react";
import { clamp } from "../scene/helpers";
import { sceneState } from "../scene/sceneState";

type PermissionCapableOrientation = typeof DeviceOrientationEvent & {
  requestPermission?: () => Promise<"granted" | "denied">;
};

/**
 * Feeds device tilt into the scene. On iOS 13+ the permission prompt needs a
 * user gesture, so the first tap or click asks once; a denial leaves the
 * scene on pointer-only input.
 */
export function useDeviceTilt() {
  const [supported, setSupported] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const Orientation = window.DeviceOrientationEvent as
      | PermissionCapableOrientation
      | undefined;

    if (!Orientation) return;
    setSupported(true);

    const onOrient = (event: DeviceOrientationEvent) => {
      const beta = event.beta ?? 0; // front/back, -180..180
      const gamma = event.gamma ?? 0; // left/right, -90..90
      sceneState.tilt.x = clamp(gamma / 40, -1, 1) * 0.6;
      sceneState.tilt.y = clamp(beta / 60, -1, 1) * 0.5;
    };

    const attach = () => {
      window.addEventListener("deviceorientation", onOrient, true);
      setEnabled(true);
    };

    if (typeof Orientation.requestPermission !== "function") {
      attach();
      return () => window.removeEventListener("deviceorientation", onOrient, true);
    }

    let cancelled = false;
    const ask = async () => {
      try {
        const result = await Orientation.requestPermission?.();
        if (!cancelled && result === "granted") attach();
      } catch {
        // No prompt available / denied — keep the fallback.
      }
    };

    window.addEventListener("touchend", ask, { once: true, passive: true });
    window.addEventListener("click", ask, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("deviceorientation", onOrient, true);
      window.removeEventListener("touchend", ask);
      window.removeEventListener("click", ask);
    };
  }, []);

  return { supported, enabled };
}
