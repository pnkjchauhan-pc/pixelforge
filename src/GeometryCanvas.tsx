
import { useEffect, useRef } from "react";

interface GeometryCanvasProps {
  pattern: string;
  complexity: number;
  palette: string;
  seed: number;
  customColors?: string[];
}

const palettes: Record<string, string[]> = {
  purple: ["#a78bfa", "#c084fc", "#e879f9", "#818cf8"],
  sunset: ["#fb7185", "#f97316", "#fbbf24", "#e879f9"],
  ocean: ["#22d3ee", "#38bdf8", "#818cf8", "#a5f3fc"],
  forest: ["#4ade80", "#86efac", "#2dd4bf", "#a3e635"],
  mono: ["#ffffff", "#b8b8b8", "#777777", "#eeeeee"],
};

export default function GeometryCanvas({
  pattern,
  complexity,
  palette,
  seed,
  customColors = [],
}: GeometryCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    const width = 900;
    const height = 600;

    canvas.width = width;
    canvas.height = height;

    const colors =
      palette === "custom" && customColors.length >= 2
        ? customColors
        : palettes[palette] ?? palettes.purple;

    ctx.fillStyle = "#080812";
    ctx.fillRect(0, 0, width, height);

    ctx.save();
    ctx.translate(width / 2, height / 2);

    ctx.lineWidth = 1.25;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const count = Math.round(30 + complexity * 2);
    const variation = (seed % 100) / 100;

    if (pattern === "spiral") {
      const arms = 3 + Math.floor(variation * 5);

      for (let arm = 0; arm < arms; arm++) {
        ctx.beginPath();

        for (let i = 0; i < count * 12; i++) {
          const t = i / (count * 12);
          const angle =
            t * Math.PI * 10 +
            (arm * Math.PI * 2) / arms;

          const radius = t * 260;

          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;

          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = colors[arm % colors.length];
        ctx.globalAlpha = 0.8;
        ctx.stroke();
      }
    }

    if (pattern === "fibonacci") {
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));

      for (let i = 0; i < count * 8; i++) {
        const angle = i * goldenAngle;
        const radius = 8 * Math.sqrt(i);

        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        const dotSize = 1.5 + (i % 5) * 0.35;

        ctx.beginPath();
        ctx.arc(x, y, dotSize, 0, Math.PI * 2);

        ctx.fillStyle = colors[i % colors.length];
        ctx.globalAlpha = 0.55 + (i % 5) * 0.08;
        ctx.fill();
      }
    }

    if (pattern === "symmetry") {
      const sides = 6 + Math.floor(variation * 6);

      for (
        let ring = 1;
        ring <= Math.floor(complexity / 4);
        ring++
      ) {
        const radius = ring * 10;

        for (let side = 0; side < sides; side++) {
          const angle = (side * Math.PI * 2) / sides;

          ctx.beginPath();
          ctx.arc(
            Math.cos(angle) * radius,
            Math.sin(angle) * radius,
            radius * 0.35,
            0,
            Math.PI * 2
          );

          ctx.strokeStyle =
            colors[(ring + side) % colors.length];

          ctx.globalAlpha = 0.45;
          ctx.stroke();
        }
      }
    }

    if (pattern === "wave") {
      for (let line = 0; line < count; line++) {
        const yOffset = (line - count / 2) * 8;

        ctx.beginPath();

        for (let x = -width / 2; x <= width / 2; x += 3) {
          const y =
            yOffset +
            Math.sin(
              x * 0.018 + line * 0.16 + variation * 5
            ) *
              45 +
            Math.sin(x * 0.008 + line * 0.3) * 30;

          if (x === -width / 2) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = colors[line % colors.length];
        ctx.globalAlpha = 0.55;
        ctx.stroke();
      }
    }

    ctx.restore();
    ctx.globalAlpha = 1;
  }, [pattern, complexity, palette, seed, customColors]);

  return (
    <canvas
      ref={canvasRef}
      className="fractal-canvas"
      aria-label={`${pattern} generative geometric artwork`}
    />
  );
}
