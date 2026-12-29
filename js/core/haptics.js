const LANDING_MS = 35;
let enabled = true;

export const setVibration = (value) => { enabled = Boolean(value); };

export const vibrateLanding = (device = globalThis.navigator, reducedMotion = false) => {
  if (!enabled || reducedMotion || typeof device?.vibrate !== 'function') return false;
  return Boolean(device.vibrate(LANDING_MS));
};
