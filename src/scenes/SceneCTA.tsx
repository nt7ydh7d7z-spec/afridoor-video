import React from "react";
import { COLORS, interp, easeOut, easeInOut, spring, VIDEO } from "../constants";

interface Props { frame: number; startFrame: number; }

// Pulsing ring animation
const PulseRing: React.FC<{ r: number; delay: number; frame: number }> = ({ r, delay, frame }) => {
  const cycle = ((frame + delay) % 60) / 60;
  const scale = 1 + cycle * 0.4;
  const opacity = 1 - cycle;
  return (
    <circle r={r * scale} fill="none"
      stroke={COLORS.gold} strokeWidth={2}
      opacity={opacity * 0.5} />
  );
};

// WhatsApp icon (simplified)
const WhatsAppIcon: React.FC<{ size: number }> = ({ size }) => (
  <g>
    <circle r={size / 2} fill="#25D366" />
    <text y={size / 6} textAnchor="middle"
      fontSize={size * 0.45}
      fontFamily="Apple Color Emoji, Segoe UI Emoji, sans-serif">
      💬
    </text>
  </g>
);

// Bouncing arrow
const BounceArrow: React.FC<{ frame: number }> = ({ frame }) => {
  const bounce = Math.sin(frame * 0.2) * 10 + 10;
  return (
    <g transform={`translate(0, ${bounce})`}>
      <polygon points="0,-16 22,10 11,10 11,30 -11,30 -11,10 -22,10"
        fill={COLORS.gold} opacity={0.9} />
    </g>
  );
};

export const SceneCTA: React.FC<Props> = ({ frame, startFrame }) => {
  const f = frame - startFrame;
  const { width, height } = VIDEO;

  // Background burst
  const bgOp = interp(f, 0, 10, 0, 1, easeOut);
  const burstScale = interp(f, 0, 20, 0.7, 1, easeOut);

  // Logo re-appear
  const logoScale = spring(f, 3, 30);
  const logoOp = interp(f, 3, 18, 0, 1, easeOut);

  // Main CTA text
  const cta1Op = interp(f, 15, 28, 0, 1, easeOut);
  const cta1Y = interp(f, 15, 28, 50, 0, easeOut);
  const cta2Op = interp(f, 22, 35, 0, 1, easeOut);
  const cta2Y = interp(f, 22, 35, 50, 0, easeOut);

  // Button
  const btnScale = spring(f, 30, 30);
  const btnOp = interp(f, 30, 42, 0, 1, easeOut);

  // Contact info
  const contactOp = interp(f, 42, 55, 0, 1, easeOut);
  const contactY = interp(f, 42, 55, 30, 0, easeOut);

  // Social proof
  const proofOp = interp(f, 55, 68, 0, 1, easeOut);

  // Final fade hold
  const holdOp = interp(f, 72, 80, 0, 1, easeOut);

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <defs>
        <radialGradient id="cta-bg" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#0D4A28" />
          <stop offset="100%" stopColor={COLORS.greenDark} />
        </radialGradient>
        <linearGradient id="btn-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={COLORS.gold} />
          <stop offset="50%" stopColor={COLORS.goldLight} />
          <stop offset="100%" stopColor={COLORS.amber} />
        </linearGradient>
        <linearGradient id="cta-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={COLORS.goldLight} />
          <stop offset="100%" stopColor={COLORS.gold} />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="4" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Background */}
      <rect x={0} y={0} width={width} height={height}
        fill="url(#cta-bg)" opacity={bgOp} />

      {/* Burst rays from center */}
      <g transform={`translate(${width / 2}, ${height / 2}) scale(${burstScale})`}
        opacity={bgOp * 0.3}>
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(angle => (
          <line key={angle}
            x1={0} y1={0}
            x2={Math.cos(angle * Math.PI / 180) * 900}
            y2={Math.sin(angle * Math.PI / 180) * 900}
            stroke={COLORS.gold}
            strokeWidth={1}
          />
        ))}
      </g>

      {/* Gold borders */}
      <rect x={0} y={0} width={width} height={12} fill={COLORS.gold} />
      <rect x={0} y={12} width={width} height={5} fill={COLORS.amber} />
      <rect x={0} y={height - 12} width={width} height={12} fill={COLORS.gold} />
      <rect x={0} y={height - 17} width={width} height={5} fill={COLORS.amber} />

      {/* ──── LOGO (re-appears) ──── */}
      <g transform={`translate(${width / 2}, 320)`}
        opacity={logoOp}
        style={{ filter: "url(#glow)" }}>
        {/* Pulse rings */}
        <PulseRing r={80} delay={0} frame={f} />
        <PulseRing r={80} delay={20} frame={f} />
        <PulseRing r={80} delay={40} frame={f} />

        {/* Logo hexagon */}
        <g transform={`scale(${logoScale})`}>
          <polygon points="0,-70 60,-35 60,35 0,70 -60,35 -60,-35"
            fill="rgba(245,166,35,0.2)"
            stroke="url(#cta-gold)"
            strokeWidth={3} />
          <circle r={46} fill={COLORS.greenDark} stroke="url(#cta-gold)" strokeWidth={2} />
          <path d="M -15 22 L -15 -6 Q -15 -24 0 -24 Q 15 -24 15 -6 L 15 22"
            fill="none" stroke={COLORS.gold} strokeWidth={5} strokeLinecap="round" />
          <rect x={-11} y={3} width={22} height={16} rx={2} fill={COLORS.gold} />
        </g>

        {/* Wordmark */}
        <text y={110} textAnchor="middle"
          fontFamily="Georgia, serif"
          fontSize={64} fontWeight="700"
          fill={COLORS.white}
          letterSpacing={6}>
          AFRIDOOR
        </text>
      </g>

      {/* ──── MAIN CTA ──── */}
      <g transform={`translate(${width / 2}, ${700 + cta1Y})`} opacity={cta1Op}>
        <text textAnchor="middle"
          fontFamily="'Helvetica Neue', Arial, sans-serif"
          fontSize={42} fontWeight="300"
          fill="rgba(255,255,255,0.85)">
          Passez votre
        </text>
      </g>
      <g transform={`translate(${width / 2}, ${760 + cta1Y})`} opacity={cta1Op}>
        <text textAnchor="middle"
          fontFamily="Georgia, serif"
          fontSize={66} fontWeight="700"
          fill={COLORS.gold}>
          1ère commande
        </text>
      </g>
      <g transform={`translate(${width / 2}, ${848 + cta2Y})`} opacity={cta2Op}>
        <text textAnchor="middle"
          fontFamily="'Helvetica Neue', Arial, sans-serif"
          fontSize={32} fontWeight="300"
          fill="rgba(255,255,255,0.7)">
          et recevez vos saveurs d'Afrique
        </text>
      </g>
      <g transform={`translate(${width / 2}, ${900 + cta2Y})`} opacity={cta2Op}>
        <text textAnchor="middle"
          fontFamily="'Helvetica Neue', Arial, sans-serif"
          fontSize={32} fontWeight="600"
          fill={COLORS.greenPale}>
          chez vous, dans le Brabant.
        </text>
      </g>

      {/* ──── ORDER BUTTON ──── */}
      <g transform={`translate(${width / 2}, 1100) scale(${btnScale})`}
        opacity={btnOp}>
        {/* Button shadow */}
        <rect x={-270} y={-38} width={540} height={76} rx={38}
          fill="rgba(0,0,0,0.3)" transform="translate(4,4)" />
        {/* Button */}
        <rect x={-270} y={-38} width={540} height={76} rx={38}
          fill="url(#btn-grad)" />
        <text y={14} textAnchor="middle"
          fontFamily="'Helvetica Neue', Arial, sans-serif"
          fontSize={34} fontWeight="700"
          fill={COLORS.greenDark}
          letterSpacing={1}>
          Commander maintenant →
        </text>
      </g>

      {/* ──── CONTACT INFO ──── */}
      <g transform={`translate(${width / 2}, ${1260 + contactY})`} opacity={contactOp}>
        {/* WhatsApp block */}
        <WhatsAppIcon size={52} />
        <text x={36} y={8} fontFamily="'Helvetica Neue', Arial, sans-serif"
          fontSize={32} fontWeight="600" fill={COLORS.white}>
          WhatsApp
        </text>
      </g>

      <g transform={`translate(${width / 2}, ${1340 + contactY})`} opacity={contactOp}>
        <rect x={-240} y={-28} width={480} height={56} rx={28}
          fill="rgba(255,255,255,0.1)" />
        <text textAnchor="middle"
          fontFamily="'Courier New', monospace"
          fontSize={34} fontWeight="700"
          fill={COLORS.goldLight}
          letterSpacing={2}>
          +32 XXX XX XX XX
        </text>
      </g>

      <g transform={`translate(${width / 2}, ${1420 + contactY})`} opacity={contactOp}>
        <text textAnchor="middle"
          fontFamily="'Helvetica Neue', Arial, sans-serif"
          fontSize={24} fontWeight="400"
          fill="rgba(255,255,255,0.55)"
          letterSpacing={3}>
          afridoor.be
        </text>
      </g>

      {/* ──── SOCIAL PROOF ──── */}
      <g transform={`translate(${width / 2}, 1580)`} opacity={proofOp}>
        <rect x={-340} y={-44} width={680} height={88} rx={12}
          fill="rgba(255,255,255,0.07)"
          stroke="rgba(245,166,35,0.2)" strokeWidth={1} />
        <text y={-12} textAnchor="middle"
          fontFamily="'Helvetica Neue', Arial, sans-serif"
          fontSize={24} fontWeight="600"
          fill={COLORS.goldLight}>
          Brabant Flamand & Wallon
        </text>
        <text y={26} textAnchor="middle"
          fontFamily="'Helvetica Neue', Arial, sans-serif"
          fontSize={22} fontWeight="300"
          fill="rgba(255,255,255,0.65)">
          Livraison à domicile · Juillet 2026
        </text>
      </g>

      {/* ──── BOUNCE ARROW ──── */}
      <g transform={`translate(${width / 2}, 1720)`} opacity={proofOp}>
        <BounceArrow frame={f} />
      </g>

      {/* ──── TAGLINE FINALE ──── */}
      <g transform={`translate(${width / 2}, 1820)`} opacity={holdOp}>
        <text textAnchor="middle"
          fontFamily="Georgia, serif"
          fontSize={26} fontWeight="400"
          fill="rgba(255,255,255,0.5)"
          fontStyle="italic">
          "L'Afrique livrée à votre porte"
        </text>
      </g>
    </svg>
  );
};
