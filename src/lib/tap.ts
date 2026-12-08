/** Short haptic on a deliberate tap, where the device allows it. */
export function tap() {
  if (typeof navigator === "undefined") return;
  const vibrate = navigator.vibrate?.bind(navigator);
  if (vibrate) vibrate(10);
}
