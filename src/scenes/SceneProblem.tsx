import React from "react";
import { COLORS, interp, easeOut, easeInOut, spring, VIDEO } from "../constants";

interface Props { frame: number; startFrame: number; }

const MapPin: React.FC<{ x: number; y: number; scale: number; color: string; label: string }> = ({
  x, y, scale, color, label
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <circle r={18} fill={color} opacity={0.2} />
    <circle r={10} fill={color} />
    <circle r={4} fill={COLORS.white} />
    <line x1={0} y1={10} x2={0} y2={30} stroke={color} strokeWidth={3} strokeLinecap="round" />
    <text y={50} textAnchor="middle" fontFamily="Arial, sans-serif" fontSize={22} fill={color} fontWeight="600">
      {label}
    </text>
  </g>
);

export const SceneProblem: React.FC<Props> = ({ frame, startFrame }) => {
  const f = frame - startFrame;
  const { width, height } = VIDEO;

  // Background shift
  const bgOpacity = interp(f, 0, 15, 0, 1, easeOut);

  // Map elements
  const mapScale = interp(f, 5, 25, 0.8, 1, easeOut);
  const mapOpacity = interp(f, 5, 25, 0, 1, easeOut);

  // Distance line
  const lineProgress = interp(f, 20, 45, 0, 1, easeOut);

  // Text elements
  const text1Op = interp(f, 30, 48, 0, 1, easeOut);
  const text1Y = interp(f, 30, 48, 30, 0, easeOut);
  const text2Op = interp(f, 45, 60, 0, 1, easeOut);
  const text2Y = interp(f, 45, 60, 30, 0, easeOut);

  // Sad face / struggle icon
  const iconBounce = spring(f, 15, 30);

  // Brabant outline (simplified polygon)
  const brabantPoints = [
    [400, 800], [480, 720], [600, 700], [700, 740],
    [720, 820], [680, 920], [580, 980], [460, 960],
    [380, 880], [400, 800]
  ].map(([x, y]) => `${x},${y}`).join(" ");

  // Brussels dot position
  const bxlX = 540, bxlY = 850;
  const homeX = 420, homeY = 760;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <defs>
        <linearGradient id="prob-bg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F8F4EE" />
          <stop offset="100%" stopColor="#EDE8DF" />
        </linearGradient>
        <marker id="arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill={COLORS.red} />
        </marker>
        <marker id="arrow-green" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill={COLORS.green} />
        </marker>
      </defs>

      {/* Cream background */}
      <rect x={0} y={0} width={width} height={height}
        fill="url(#prob-bg)" opacity={bgOpacity} />

      {/* Top band */}
      <rect x={0} y={0} width={width} height={10} fill={COLORS.green} />

      {/* ──── MAP AREA ──── */}
      <g opacity={mapOpacity}
        transform={`translate(${width / 2 - 540 / 2}, ${height / 2 - 700}) scale(${mapScale})`}>

        {/* Belgium outline hint (simplified) */}
        <rect x={60} y={60} width={420} height={340} rx={8}
          fill="rgba(26,107,60,0.06)" stroke="rgba(26,107,60,0.2)" strokeWidth={2} />

        {/* Brabant region highlight */}
        <polygon
          points={brabantPoints}
          fill="rgba(26,107,60,0.12)"
          stroke={COLORS.green}
          strokeWidth={2.5}
          strokeDasharray="8,4"
          transform="translate(-340,-680)"
        />

        {/* Distance line — Brussels to home */}
        <line
          x1={bxlX - 340} y1={bxlY - 680}
          x2={homeX - 340 + lineProgress * (bxlX - homeX)}
          y2={homeY - 680 + lineProgress * (bxlY - homeY)}
          stroke={COLORS.red}
          strokeWidth={4}
          strokeDasharray="12,6"
          markerEnd="url(#arrow)"
          opacity={lineProgress}
        />

        {/* Brussels pin */}
        <MapPin x={bxlX - 340} y={bxlY - 680} scale={0.9} color={COLORS.red} label="Épicerie africaine" />

        {/* Home pin */}
        <MapPin x={homeX - 340} y={homeY - 680} scale={0.9} color={COLORS.green} label="Chez vous" />

        {/* Distance label */}
        <g
          transform={`translate(${(bxlX + homeX) / 2 - 340}, ${(bxlY + homeY) / 2 - 740})`}
          opacity={lineProgress}
        >
          <rect x={-55} y={-18} width={110} height={36} rx={18}
            fill={COLORS.red} />
          <text textAnchor="middle" y={8} fontFamily="Arial, sans-serif"
            fontSize={20} fontWeight="700" fill={COLORS.white}>
            50+ km
          </text>
        </g>
      </g>

      {/* ──── PROBLEM TEXT ──── */}
      <g transform={`translate(${width / 2}, ${height / 2 + 350 + text1Y})`} opacity={text1Op}>
        <text textAnchor="middle" fontFamily="Georgia, serif"
          fontSize={52} fontWeight="700" fill={COLORS.text}>
          Vous habitez le
        </text>
      </g>
      <g transform={`translate(${width / 2}, ${height / 2 + 420 + text1Y})`} opacity={text1Op}>
        <text textAnchor="middle" fontFamily="Georgia, serif"
          fontSize={52} fontWeight="700" fill={COLORS.green}>
          Brabant ?
        </text>
      </g>

      <g transform={`translate(${width / 2}, ${height / 2 + 540 + text2Y})`} opacity={text2Op}>
        {/* Red emphasis box */}
        <rect x={-340} y={-48} width={680} height={64} rx={8}
          fill="rgba(192,57,43,0.08)" />
        <text textAnchor="middle" fontFamily="'Helvetica Neue', Arial, sans-serif"
          fontSize={36} fontWeight="400" fill={COLORS.red}>
          Vos produits africains sont
        </text>
      </g>
      <g transform={`translate(${width / 2}, ${height / 2 + 610 + text2Y})`} opacity={text2Op}>
        <text textAnchor="middle" fontFamily="'Helvetica Neue', Arial, sans-serif"
          fontSize={36} fontWeight="700" fill={COLORS.red}>
          à des heures de route.
        </text>
      </g>

      {/* Bottom teaser */}
      <g transform={`translate(${width / 2}, ${height - 200})`}
        opacity={interp(f, 65, 80, 0, 1, easeOut)}>
        <text textAnchor="middle" fontFamily="'Helvetica Neue', Arial, sans-serif"
          fontSize={30} fontWeight="600" fill={COLORS.green}
          letterSpacing={1}>
          Jusqu'à aujourd'hui.
        </text>
      </g>
    </svg>
  );
};
