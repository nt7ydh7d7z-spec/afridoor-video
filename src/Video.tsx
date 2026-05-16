import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SceneIntro } from "./scenes/SceneIntro";
import { SceneProblem } from "./scenes/SceneProblem";
import { SceneSolution } from "./scenes/SceneSolution";
import { SceneProducts } from "./scenes/SceneProducts";
import { SceneCTA } from "./scenes/SceneCTA";
import { VIDEO, COLORS, interp, easeInOut } from "./constants";

// Scene timing (in frames at 30fps)
// Total: 900 frames = 30 seconds
const SCENES = [
  { id: "intro",    start: 0,   end: 180, label: "Intro (0-6s)" },
  { id: "problem",  start: 160, end: 360, label: "Problème (5-12s)" },
  { id: "solution", start: 340, end: 570, label: "Solution (11-19s)" },
  { id: "products", start: 550, end: 750, label: "Produits (18-25s)" },
  { id: "cta",      start: 730, end: 900, label: "CTA (24-30s)" },
];

// Crossfade between scenes
const getCrossfadeOpacity = (
  frame: number,
  sceneStart: number,
  sceneEnd: number,
  prevEnd: number,
  nextStart: number
): number => {
  const FADE = 20; // frames of crossfade

  // Fade in from previous scene
  if (frame < sceneStart + FADE && sceneStart > 0) {
    return interp(frame, sceneStart, sceneStart + FADE, 0, 1, easeInOut);
  }
  // Fade out to next scene
  if (frame > sceneEnd - FADE && sceneEnd < VIDEO.totalFrames) {
    return interp(frame, sceneEnd - FADE, sceneEnd, 1, 0, easeInOut);
  }
  return 1;
};

export const AfriDoorVideo: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{
      backgroundColor: COLORS.greenDark,
      width: VIDEO.width,
      height: VIDEO.height,
    }}>
      {/* ──── SCENE 1: INTRO ──── */}
      {frame >= SCENES[0].start && frame <= SCENES[0].end && (
        <AbsoluteFill style={{
          opacity: getCrossfadeOpacity(frame, SCENES[0].start, SCENES[0].end, 0, SCENES[1].start)
        }}>
          <SceneIntro frame={frame} startFrame={SCENES[0].start} />
        </AbsoluteFill>
      )}

      {/* ──── SCENE 2: PROBLEM ──── */}
      {frame >= SCENES[1].start && frame <= SCENES[1].end && (
        <AbsoluteFill style={{
          opacity: getCrossfadeOpacity(frame, SCENES[1].start, SCENES[1].end, SCENES[0].end, SCENES[2].start)
        }}>
          <SceneProblem frame={frame} startFrame={SCENES[1].start} />
        </AbsoluteFill>
      )}

      {/* ──── SCENE 3: SOLUTION ──── */}
      {frame >= SCENES[2].start && frame <= SCENES[2].end && (
        <AbsoluteFill style={{
          opacity: getCrossfadeOpacity(frame, SCENES[2].start, SCENES[2].end, SCENES[1].end, SCENES[3].start)
        }}>
          <SceneSolution frame={frame} startFrame={SCENES[2].start} />
        </AbsoluteFill>
      )}

      {/* ──── SCENE 4: PRODUCTS ──── */}
      {frame >= SCENES[3].start && frame <= SCENES[3].end && (
        <AbsoluteFill style={{
          opacity: getCrossfadeOpacity(frame, SCENES[3].start, SCENES[3].end, SCENES[2].end, SCENES[4].start)
        }}>
          <SceneProducts frame={frame} startFrame={SCENES[3].start} />
        </AbsoluteFill>
      )}

      {/* ──── SCENE 5: CTA ──── */}
      {frame >= SCENES[4].start && frame <= SCENES[4].end && (
        <AbsoluteFill style={{
          opacity: getCrossfadeOpacity(frame, SCENES[4].start, SCENES[4].end, SCENES[3].end, VIDEO.totalFrames)
        }}>
          <SceneCTA frame={frame} startFrame={SCENES[4].start} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
