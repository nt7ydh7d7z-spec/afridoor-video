import React from "react";
import { COLORS, interp, easeOut, easeInOut, spring, VIDEO } from "../constants";

interface Props { frame: number; startFrame: number; }

// Animated delivery truck
const Truck: React.FC<{ x: number; y: number; scale: number }> = ({ x, y, scale }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Body */}
    <rect x={-90} y={-50} width={120} height={80} rx={8} fill={COLORS.green} />
    {/* Cargo */}
    <rect x={-90} y={-50} width={50} height={80} rx={4} fill={COLORS.greenDark} />
    {/* Window */}
    <rect x={20} y={-38} width={36} height={28} rx={4} fill="#B3E5FC" opacity={0.9} />
    {/* AfriDoor logo on side */}
    <rect x={-80} y={-35} width={36} height={50} rx={3} fill={COLORS.gold} opacity={0.9} />
    <text x={-62} y={-14} textAnchor="middle" fontFamily="Georgia, serif"
      fontSize={10} fontWeight="700" fill={COLORS.greenDark}>AD</text>
    {/* Wheels */}
    <circle cx={-50} cy={34} r={18} fill={COLORS.text} />
    <circle cx={-50} cy={34} r={10} fill="#555" />
    <circle cx={-50} cy={34} r={4} fill={COLORS.gold} />
    <circle cx={20} cy={34} r={18} fill={COLORS.text} />
    <circle cx={20} cy={34} r={10} fill="#555" />
    <circle cx={20} cy={34} r={4} fill={COLORS.gold} />
    {/* Front grill */}
    <rect x={30} y={-10} width={10} height={4} rx={2} fill={COLORS.gold} />
    <rect x={30} y={-2} width={10} height={4} rx={2} fill={COLORS.gold} />
    {/* Exhaust */}
    <rect x={-92} y={-10} width={6} height={18} rx={3} fill="#777" />
  </g>
);

// Package / box
const Package: React.FC<{ x: number; y: number; scale: number; delay: number; frame: number }> = ({
  x, y, scale, delay, frame
}) => {
  const s = spring(frame, delay, 30);
  const bounce = Math.sin(frame * 0.15 + delay) * 4;
  return (
    <g transform={`translate(${x}, ${y + bounce}) scale(${s * scale})`}>
      <rect x={-28} y={-28} width={56} height={56} rx={6} fill={COLORS.gold} />
      <rect x={-28} y={-28} width={56} height={20} rx={6} fill={COLORS.amber} />
      <rect x={-28} y={-8} width={56} height={4} fill={COLORS.amber} />
      <line x1={0} y1={-28} x2={0} y2={28} stroke={COLORS.green} strokeWidth={3} />
      <text y={8} textAnchor="middle" fontFamily="Arial, sans-serif"
        fontSize={14} fontWeight="700" fill={COLORS.greenDark}>AD</text>
    </g>
  );
};

// Delivery checkmark
const CheckMark: React.FC<{ x: number; y: number; scale: number }> = ({ x, y, scale }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <circle r={40} fill={COLORS.green} />
    <polyline
      points="-18,0 -6,14 22,-14"
      fill="none"
      stroke={COLORS.white}
      strokeWidth={8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </g>
);

export const SceneSolution: React.FC<Props> = ({ frame, startFrame }) => {
  const f = frame - startFrame;
  const { width, height } = VIDEO;

  // Background
  const bgOpacity = interp(f, 0, 12, 0, 1, easeOut);

  // Truck animation — drives across screen
  const truckX = interp(f, 0, 55, -150, width + 50, x => x);
  const truckBounce = Math.sin(f * 0.4) * 6;

  // Road
  const roadOpacity = interp(f, 0, 15, 0, 1, easeOut);

  // Packages appearing
  const pkg1Scale = spring(f, 20, 30);
  const pkg2Scale = spring(f, 28, 30);
  const pkg3Scale = spring(f, 35, 30);

  // Checkmark
  const checkScale = spring(f, 50, 30);
  const checkOpacity = interp(f, 50, 65, 0, 1, easeOut);

  // Solution text
  const title1Op = interp(f, 15, 30, 0, 1, easeOut);
  const title1Y = interp(f, 15, 30, 40, 0, easeOut);
  const title2Op = interp(f, 30, 45, 0, 1, easeOut);
  const title2Y = interp(f, 30, 45, 40, 0, easeOut);

  // Benefits
  const benefit1Op = interp(f, 48, 60, 0, 1, easeOut);
  const benefit2Op = interp(f, 55, 67, 0, 1, easeOut);
  const benefit3Op = interp(f, 62, 74, 0, 1, easeOut);

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <defs>
        <linearGradient id="sol-bg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={COLORS.greenDark} />
          <stop offset="40%" stopColor={COLORS.green} />
          <stop offset="100%" stopColor="#0D3D22" />
        </linearGradient>
        <linearGradient id="road-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(255,255,255,0)" />
          <stop offset="20%" stopColor="rgba(255,255,255,0.15)" />
          <stop offset="80%" stopColor="rgba(255,255,255,0.15)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
      </defs>

      {/* Background */}
      <rect x={0} y={0} width={width} height={height}
        fill="url(#sol-bg)" opacity={bgOpacity} />

      {/* Decorative circles bg */}
      <circle cx={width / 2} cy={height * 0.35} r={380}
        fill="rgba(255,255,255,0.04)" />
      <circle cx={width / 2} cy={height * 0.35} r={280}
        fill="rgba(255,255,255,0.04)" />

      {/* Gold borders */}
      <rect x={0} y={0} width={width} height={8} fill={COLORS.gold} />
      <rect x={0} y={height - 8} width={width} height={8} fill={COLORS.gold} />

      {/* ──── SOLUTION TITLE ──── */}
      <g transform={`translate(${width / 2}, 200 + ${title1Y})`} opacity={title1Op}>
        <text textAnchor="middle" fontFamily="Georgia, serif"
          fontSize={56} fontWeight="700" fill={COLORS.white}>
          La solution :
        </text>
      </g>
      <g transform={`translate(${width / 2}, 290 + ${title2Y})`} opacity={title2Op}>
        <text textAnchor="middle" fontFamily="Georgia, serif"
          fontSize={72} fontWeight="700" fill={COLORS.gold}>
          AfriDoor
        </text>
      </g>
      <g transform={`translate(${width / 2}, 370 + ${title2Y})`} opacity={title2Op}>
        <text textAnchor="middle" fontFamily="'Helvetica Neue', Arial, sans-serif"
          fontSize={30} fontWeight="300" fill="rgba(255,255,255,0.75)"
          letterSpacing={2}>
          vous livre à domicile
        </text>
      </g>

      {/* ──── ROAD ──── */}
      <g opacity={roadOpacity}>
        <rect x={0} y={height / 2 - 10} width={width} height={120} rx={0}
          fill="rgba(0,0,0,0.3)" />
        <rect x={0} y={height / 2 + 48} width={width} height={4}
          fill="rgba(255,255,255,0.2)" />
        {/* Dashed center line */}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => (
          <rect key={i}
            x={i * 140 + (f * 3 % 140) - 140}
            y={height / 2 + 48}
            width={80} height={4} rx={2}
            fill="rgba(255,255,255,0.4)"
          />
        ))}
        <rect x={0} y={height / 2} width={width} height={4}
          fill="rgba(255,255,255,0.1)" />
      </g>

      {/* ──── TRUCK ──── */}
      <Truck x={truckX} y={height / 2 + 50 + truckBounce} scale={1.4} />

      {/* Motion lines behind truck */}
      {f < 55 && [0, 1, 2, 3].map(i => (
        <line key={i}
          x1={truckX - 120 - i * 40}
          y1={height / 2 + 20 + i * 12}
          x2={truckX - 140 - i * 40}
          y2={height / 2 + 20 + i * 12}
          stroke="rgba(255,255,255,0.3)"
          strokeWidth={3 - i * 0.5}
          strokeLinecap="round"
          opacity={Math.max(0, 1 - i * 0.25)}
        />
      ))}

      {/* ──── PACKAGES ──── */}
      <Package x={280} y={height / 2 - 120} scale={1.1} delay={20} frame={f} />
      <Package x={540} y={height / 2 - 140} scale={1.3} delay={28} frame={f} />
      <Package x={800} y={height / 2 - 115} scale={1} delay={35} frame={f} />

      {/* ──── CHECKMARK ──── */}
      <g opacity={checkOpacity}>
        <CheckMark x={width / 2} y={height / 2 + 260} scale={checkScale} />
        <text
          x={width / 2} y={height / 2 + 330}
          textAnchor="middle"
          fontFamily="'Helvetica Neue', Arial, sans-serif"
          fontSize={28} fontWeight="600"
          fill={COLORS.greenPale}
          opacity={checkOpacity}
        >
          Livraison garantie
        </text>
      </g>

      {/* ──── BENEFITS ──── */}
      {[
        { text: "🥬  Légumes & épicerie sub-saharienne", op: benefit1Op, y: height / 2 + 460 },
        { text: "🐟  Poissons fumés & produits frais", op: benefit2Op, y: height / 2 + 540 },
        { text: "📦  Livraison le jour convenu chez vous", op: benefit3Op, y: height / 2 + 620 },
      ].map(({ text, op, y }, i) => (
        <g key={i} transform={`translate(${width / 2}, ${y})`} opacity={op}>
          <rect x={-300} y={-28} width={600} height={54} rx={27}
            fill="rgba(255,255,255,0.1)" />
          <text
            textAnchor="middle"
            fontFamily="'Helvetica Neue', Arial, sans-serif"
            fontSize={26} fontWeight="400"
            fill={COLORS.white}
          >
            {text}
          </text>
        </g>
      ))}
    </svg>
  );
};
