import React from "react";
import { COLORS, interp, easeOut, easeInOut, spring, VIDEO } from "../constants";

interface Props {
  frame: number;
  startFrame: number;
}

// Decorative African pattern element
const PatternDot: React.FC<{ x: number; y: number; size: number; delay: number; frame: number; color: string }> = ({
  x, y, size, delay, frame, color
}) => {
  const s = spring(frame, delay, 30);
  return (
    <circle
      cx={x} cy={y} r={size * s}
      fill={color}
      opacity={0.6 * s}
    />
  );
};

export const SceneIntro: React.FC<Props> = ({ frame, startFrame }) => {
  const f = frame - startFrame;
  const { width, height } = VIDEO;

  // Background reveal
  const bgScale = interp(f, 0, 20, 0.95, 1, easeOut);

  // Logo elements
  const logoOpacity = interp(f, 10, 35, 0, 1, easeOut);
  const logoY = interp(f, 10, 35, 60, 0, easeOut);
  const logoScale = interp(f, 10, 35, 0.8, 1, easeOut);

  // Slogan
  const sloganOpacity = interp(f, 40, 60, 0, 1, easeOut);
  const sloganY = interp(f, 40, 60, 40, 0, easeOut);

  // Decorative circle ring
  const ringScale = spring(f, 5, 30);
  const ringOpacity = interp(f, 5, 25, 0, 1, easeOut);

  // Tagline underline
  const lineWidth = interp(f, 50, 70, 0, 280, easeOut);

  // Pattern dots
  const dots = [
    { x: 120, y: 200, size: 18, delay: 3, color: COLORS.gold },
    { x: 960, y: 180, size: 24, delay: 8, color: COLORS.goldLight },
    { x: 80, y: 1700, size: 20, delay: 5, color: COLORS.gold },
    { x: 1000, y: 1720, size: 16, delay: 10, color: COLORS.greenLight },
    { x: 200, y: 950, size: 12, delay: 15, color: COLORS.goldLight },
    { x: 880, y: 900, size: 14, delay: 12, color: COLORS.gold },
    { x: 540, y: 120, size: 10, delay: 18, color: COLORS.greenLight },
    { x: 540, y: 1800, size: 10, delay: 20, color: COLORS.gold },
  ];

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <defs>
        {/* Background gradient */}
        <radialGradient id="bgGrad" cx="50%" cy="45%" r="65%">
          <stop offset="0%" stopColor="#0D4A28" />
          <stop offset="100%" stopColor={COLORS.greenDark} />
        </radialGradient>

        {/* Gold shimmer */}
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={COLORS.goldLight} />
          <stop offset="50%" stopColor={COLORS.gold} />
          <stop offset="100%" stopColor={COLORS.amber} />
        </linearGradient>

        {/* Logo text gradient */}
        <linearGradient id="textGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={COLORS.white} />
          <stop offset="100%" stopColor="rgba(255,255,255,0.85)" />
        </linearGradient>
      </defs>

      {/* Background */}
      <rect
        x={0} y={0} width={width} height={height}
        fill="url(#bgGrad)"
        transform={`scale(${bgScale}) translate(${(width * (1 - bgScale)) / bgScale / 2}, ${(height * (1 - bgScale)) / bgScale / 2})`}
      />

      {/* African kente-inspired top border stripe */}
      <rect x={0} y={0} width={width} height={12} fill={COLORS.gold} />
      <rect x={0} y={12} width={width} height={6} fill={COLORS.amber} />
      <rect x={0} y={18} width={width} height={3} fill={COLORS.goldLight} />

      {/* Bottom border */}
      <rect x={0} y={height - 12} width={width} height={12} fill={COLORS.gold} />
      <rect x={0} y={height - 18} width={width} height={6} fill={COLORS.amber} />

      {/* Pattern dots */}
      <g>
        {dots.map((d, i) => (
          <PatternDot key={i} {...d} frame={f} />
        ))}
      </g>

      {/* Decorative concentric rings around logo */}
      <g
        transform={`translate(${width / 2}, ${height / 2 - 80})`}
        opacity={ringOpacity}
      >
        <circle r={320 * ringScale} fill="none" stroke="rgba(245,166,35,0.08)" strokeWidth={2} />
        <circle r={240 * ringScale} fill="none" stroke="rgba(245,166,35,0.12)" strokeWidth={1.5} />
        <circle r={170 * ringScale} fill="rgba(245,166,35,0.04)" stroke="rgba(245,166,35,0.18)" strokeWidth={1} />
      </g>

      {/* ──── LOGO GROUP ──── */}
      <g
        transform={`translate(${width / 2}, ${height / 2 - 80 + logoY})`}
        opacity={logoOpacity}
      >
        {/* Outer hexagon — AfriDoor emblem */}
        <g transform={`scale(${logoScale})`}>
          {/* Hexagon background */}
          <polygon
            points="0,-90 78,-45 78,45 0,90 -78,45 -78,-45"
            fill="rgba(245,166,35,0.15)"
            stroke="url(#goldGrad)"
            strokeWidth={3}
          />

          {/* Inner circle */}
          <circle r={60} fill={COLORS.greenDark} stroke="url(#goldGrad)" strokeWidth={2.5} />

          {/* Stylized "A" for AfriDoor */}
          <g fill={COLORS.white}>
            {/* Door/arch shape */}
            <path
              d="M -20 28 L -20 -8 Q -20 -32 0 -32 Q 20 -32 20 -8 L 20 28"
              fill="none"
              stroke={COLORS.gold}
              strokeWidth={6}
              strokeLinecap="round"
            />
            {/* Delivery box */}
            <rect x={-14} y={4} width={28} height={20} rx={2}
              fill={COLORS.gold} />
            <line x1={-14} y1={12} x2={14} y2={12}
              stroke={COLORS.greenDark} strokeWidth={2} />
            <line x1={0} y1={4} x2={0} y2={24}
              stroke={COLORS.greenDark} strokeWidth={2} />
          </g>
        </g>

        {/* AFRIDOOR wordmark */}
        <text
          y={130}
          textAnchor="middle"
          fontFamily="'Georgia', serif"
          fontSize={88}
          fontWeight="700"
          fill="url(#textGrad)"
          letterSpacing={8}
        >
          AFRIDOOR
        </text>

        {/* Gold underline */}
        <rect
          x={-lineWidth / 2}
          y={160}
          width={lineWidth}
          height={4}
          rx={2}
          fill="url(#goldGrad)"
        />
      </g>

      {/* ──── SLOGAN ──── */}
      <g
        transform={`translate(${width / 2}, ${height / 2 + 160 + sloganY})`}
        opacity={sloganOpacity}
      >
        {/* Background pill */}
        <rect
          x={-260} y={-26} width={520} height={52}
          rx={26}
          fill="rgba(245,166,35,0.15)"
          stroke="rgba(245,166,35,0.3)"
          strokeWidth={1}
        />
        <text
          textAnchor="middle"
          fontFamily="'Helvetica Neue', Arial, sans-serif"
          fontSize={28}
          fontWeight="400"
          fill={COLORS.goldLight}
          letterSpacing={2}
        >
          Vos saveurs d'Afrique
        </text>
      </g>

      <g
        transform={`translate(${width / 2}, ${height / 2 + 240 + sloganY})`}
        opacity={sloganOpacity * 0.9}
      >
        <text
          textAnchor="middle"
          fontFamily="'Helvetica Neue', Arial, sans-serif"
          fontSize={22}
          fontWeight="300"
          fill="rgba(255,255,255,0.7)"
          letterSpacing={1}
        >
          sans vous déplacer.
        </text>
      </g>

      {/* ──── DELIVERY ZONE SUBTITLE ──── */}
      <g
        transform={`translate(${width / 2}, ${height - 280})`}
        opacity={interp(f, 60, 80, 0, 1, easeOut)}
      >
        <text
          textAnchor="middle"
          fontFamily="'Helvetica Neue', Arial, sans-serif"
          fontSize={20}
          fontWeight="400"
          fill="rgba(255,255,255,0.6)"
          letterSpacing={3}
        >
          BRABANT FLAMAND & WALLON
        </text>
      </g>
    </svg>
  );
};
