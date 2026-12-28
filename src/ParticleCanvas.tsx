
import { useEffect, useRef } from "react";

interface ParticleCanvasProps {
  density: number;
  palette: string;
  seed: number;
  customColors?: string[];
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

const palettes: Record<string, string[]> = {
  purple: ["#a78bfa", "#c084fc", "#e879f9", "#818cf8"],
  sunset: ["#fb7185", "#f97316", "#fbbf24", "#e879f9"],
  ocean: ["#22d3ee", "#38bdf8", "#818cf8", "#a5f3fc"],
  forest: ["#4ade80", "#86efac", "#2dd4bf", "#a3e635"],
  mono: ["#ffffff", "#b8b8b8", "#777777", "#eeeeee"],
};

export default function ParticleCanvas({
  density,
  palette,
  seed,
  customColors = [],
}: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    const width = 900;
    const height = 600;

    canvas.width = width;
    canvas.height = height;

    const selectedColors =
      palette === "custom" && customColors.length >= 2
        ? customColors
        : palettes[palette] ?? palettes.purple;

    const particleCount = Math.round(density * 12);

    let animationId = 0;
    let randomSeed = seed || 1;

    const random = () => {
      randomSeed = (randomSeed * 16807) % 2147483647;
      return (randomSeed - 1) / 2147483646;
    };

    const particles: Particle[] = Array.from(
      { length: particleCount },
      () => ({
        x: random() * width,
        y: random() * height,
        vx: 0,
        vy: 0,
        life: 100 + random() * 300,
      })
    );

    ctx.fillStyle = "#080812";
    ctx.fillRect(0, 0, width, height);

    const animate = () => {
      ctx.fillStyle = "rgba(8, 8, 18, 0.035)";
      ctx.fillRect(0, 0, width, height);

      particles.forEach((particle, index) => {
        const angle =
          Math.sin(particle.x * 0.009 + seed * 0.01) *
            Math.cos(particle.y * 0.009) *
            3 +
          Math.sin((particle.x + particle.y) * 0.003) * 2;

        particle.vx += Math.cos(angle) * 0.12;
        particle.vy += Math.sin(angle) * 0.12;

        particle.vx *= 0.96;
        particle.vy *= 0.96;

        const oldX = particle.x;
        const oldY = particle.y;

        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.life--;

        if (
          particle.x < 0 ||
          particle.x > width ||
          particle.y < 0 ||
          particle.y > height ||
          particle.life <= 0
        ) {
          particle.x = random() * width;
          particle.y = random() * height;
          particle.vx = 0;
          particle.vy = 0;
          particle.life = 100 + random() * 300;
        }

        const particleColor =
          selectedColors[index % selectedColors.length];

        ctx.beginPath();
        ctx.moveTo(oldX, oldY);
        ctx.lineTo(particle.x, particle.y);

        ctx.strokeStyle = particleColor;
        ctx.globalAlpha = 0.65;
        ctx.lineWidth = 1.2;
        ctx.shadowBlur = 8;
        ctx.shadowColor = particleColor;
        ctx.stroke();
      });

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [density, palette, seed, customColors]);

  return (
    <canvas
      ref={canvasRef}
      className="fractal-canvas"
      aria-label="Animated particle flow field artwork"
    />
  );
}
