import React from "react";
import { COLORS, interp, easeOut, spring, VIDEO } from "../constants";

interface Props { frame: number; startFrame: number; }

interface ProductCard {
  label: string;
  emoji: string;
  color: string;
  accent: string;
  price: string;
  delay: number;
  x: number;
  y: number;
}

const PRODUCTS: ProductCard[] = [
  { label: "Légumes frais", emoji: "🥬", color: "#1B5E20", accent: "#A5D6A7", price: "Dès 25€", delay: 0, x: 200, y: 420 },
  { label: "Poissons fumés", emoji: "🐟", color: "#0D47A1", accent: "#90CAF9", price: "Dès 30€", delay: 8, x: 880, y: 420 },
  { label: "Épicerie sèche", emoji: "🫙", color: "#E65100", accent: "#FFCC80", price: "Dès 20€", delay: 16, x: 200, y: 900 },
  { label: "Packs famille", emoji: "📦", color: "#4A148C", accent: "#CE93D8", price: "Dès 60€", delay: 24, x: 880, y: 900 },
];

const Card: React.FC<{ product: ProductCard; frame: number }> = ({ product, frame }) => {
  const s = spring(frame, product.delay, 30);
  const bounce = Math.sin((frame + product.delay) * 0.12) * 5;

  return (
    <g transform={`translate(${product.x}, ${product.y + bounce}) scale(${s})`}>
      {/* Card shadow */}
      <rect x={-165} y={-185} width={330} height={360} rx={20}
        fill="rgba(0,0,0,0.2)" transform="translate(6,6)" />
      {/* Card background */}
      <rect x={-165} y={-185} width={330} height={360} rx={20}
        fill={product.color} />
      {/* Top accent strip */}
      <rect x={-165} y={-185} width={330} height={14} rx={4}
        fill={product.accent} opacity={0.6} />
      {/* Emoji */}
      <text y={-40} textAnchor="middle"
        fontSize={90} fontFamily="Apple Color Emoji, Segoe UI Emoji, sans-serif">
        {product.emoji}
      </text>
      {/* Label */}
      <text y={60} textAnchor="middle"
        fontFamily="'Helvetica Neue', Arial, sans-serif"
        fontSize={32} fontWeight="700" fill={COLORS.white}>
        {product.label}
      </text>
      {/* Price pill */}
      <rect x={-70} y={90} width={140} height={44} rx={22}
        fill="rgba(255,255,255,0.18)" />
      <text y={119} textAnchor="middle"
        fontFamily="'Helvetica Neue', Arial, sans-serif"
        fontSize={26} fontWeight="600" fill={product.accent}>
        {product.price}
      </text>
    </g>
  );
};

export const SceneProducts: React.FC<Props> = ({ frame, startFrame }) => {
  const f = frame - startFrame;
  const { width, height } = VIDEO;

  const bgOp = interp(f, 0, 12, 0, 1, easeOut);
  const titleOp = interp(f, 5, 22, 0, 1, easeOut);
  const titleY = interp(f, 5, 22, 40, 0, easeOut);

  // Floating decorative elements
  const floatA = Math.sin(f * 0.08) * 12;
  const floatB = Math.cos(f * 0.1) * 10;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <defs>
        <linearGradient id="prod-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1C1C1A" />
          <stop offset="100%" stopColor="#0A1F0F" />
        </linearGradient>
        <radialGradient id="glow-center" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor="rgba(26,107,60,0.25)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0)" />
        </radialGradient>
      </defs>

      {/* Background */}
      <rect x={0} y={0} width={width} height={height}
        fill="url(#prod-bg)" opacity={bgOp} />
      <rect x={0} y={0} width={width} height={height}
        fill="url(#glow-center)" opacity={bgOp} />

      {/* Gold borders */}
      <rect x={0} y={0} width={width} height={8} fill={COLORS.gold} />
      <rect x={0} y={height - 8} width={width} height={8} fill={COLORS.gold} />

      {/* Floating bg dots */}
      <circle cx={100 + floatA} cy={300} r={80}
        fill="rgba(245,166,35,0.05)" />
      <circle cx={980 + floatB} cy={1600} r={100}
        fill="rgba(26,107,60,0.08)" />

      {/* ──── TITLE ──── */}
      <g transform={`translate(${width / 2}, ${200 + titleY})`} opacity={titleOp}>
        <text textAnchor="middle" fontFamily="Georgia, serif"
          fontSize={54} fontWeight="700" fill={COLORS.white}>
          Nos produits
        </text>
      </g>
      <g transform={`translate(${width / 2}, ${268 + titleY})`} opacity={titleOp}>
        <text textAnchor="middle" fontFamily="'Helvetica Neue', Arial, sans-serif"
          fontSize={26} fontWeight="300" fill={COLORS.gold} letterSpacing={3}>
          AUTHENTICITÉ & FRAÎCHEUR
        </text>
      </g>
      {/* Underline */}
      <rect
        x={width / 2 - 120}
        y={290}
        width={interp(f, 15, 30, 0, 240, easeOut)}
        height={3} rx={2}
        fill={COLORS.gold}
        opacity={titleOp}
      />

      {/* ──── PRODUCT CARDS ──── */}
      {PRODUCTS.map((p, i) => (
        <Card key={i} product={p} frame={f} />
      ))}

      {/* ──── DIVIDER LINE ──── */}
      <line x1={540} y1={420} x2={540} y2={1320}
        stroke="rgba(245,166,35,0.2)" strokeWidth={1}
        opacity={interp(f, 20, 35, 0, 1, easeOut)} />
      <line x1={100} y1={660} x2={980} y2={660}
        stroke="rgba(245,166,35,0.2)" strokeWidth={1}
        opacity={interp(f, 20, 35, 0, 1, easeOut)} />

      {/* ──── BOTTOM MESSAGE ──── */}
      <g transform={`translate(${width / 2}, 1420)`}
        opacity={interp(f, 55, 72, 0, 1, easeOut)}>
        <rect x={-300} y={-34} width={600} height={68} rx={34}
          fill={COLORS.green} />
        <text textAnchor="middle" fontFamily="'Helvetica Neue', Arial, sans-serif"
          fontSize={28} fontWeight="600" fill={COLORS.white}>
          Commande min. 25€ · Brabant
        </text>
      </g>

      {/* Zone badge */}
      <g transform={`translate(${width / 2}, 1520)`}
        opacity={interp(f, 62, 78, 0, 1, easeOut)}>
        <text textAnchor="middle" fontFamily="'Helvetica Neue', Arial, sans-serif"
          fontSize={22} fontWeight="400" fill="rgba(255,255,255,0.55)"
          letterSpacing={2}>
          Flamand · Wallon
        </text>
      </g>
    </svg>
  );
};
