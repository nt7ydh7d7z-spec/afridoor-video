// AfriDoor — Design tokens
export const COLORS = {
  green: "#1A6B3C",
  greenLight: "#4CAF50",
  greenDark: "#0D3D22",
  greenPale: "#D6EAD9",
  gold: "#F5A623",
  goldLight: "#FDD272",
  amber: "#E8820C",
  cream: "#FBF7F0",
  white: "#FFFFFF",
  black: "#0A0A0A",
  text: "#1C1C1A",
  muted: "#6B6A64",
  red: "#C0392B",
};

export const FONTS = {
  display: "'Georgia', 'DM Serif Display', serif",
  body: "'Helvetica Neue', Arial, sans-serif",
  mono: "'Courier New', monospace",
};

// Video specs — Instagram Reel 9:16
export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
  durationInSeconds: 30,
  get totalFrames() { return this.fps * this.durationInSeconds; },
};

// Easing helpers
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
export const easeIn = (t: number) => t * t * t;
export const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export const clamp = (v: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, v));

// Interpolate with easing
export const interp = (
  frame: number,
  start: number,
  end: number,
  fromVal: number,
  toVal: number,
  ease = easeOut
) => {
  const t = clamp((frame - start) / (end - start));
  return fromVal + ease(t) * (toVal - fromVal);
};

// Spring-like bounce
export const spring = (frame: number, from: number, fps = 30) => {
  const t = (frame - from) / fps;
  if (t <= 0) return 0;
  const damping = 12;
  const stiffness = 180;
  const w = Math.sqrt(stiffness - (damping * damping) / 4);
  return 1 - Math.exp((-damping / 2) * t) * Math.cos(w * t);
};
