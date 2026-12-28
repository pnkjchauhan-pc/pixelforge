
import { useEffect, useRef, useState } from "react";
import { parse } from "mathjs";

type RenderType = "function" | "parametric" | "polar" | "fractal";

interface EquationCanvasProps {
  equation: string;
  secondEquation: string;
  renderType: RenderType;
}

const WIDTH = 900;
const HEIGHT = 600;

function EquationCanvas({
  equation,
  secondEquation,
  renderType,
}: EquationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    setError("");

    // Background
    ctx.fillStyle = "#090912";
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    // Grid
    ctx.strokeStyle = "rgba(255,255,255,0.07)";
    ctx.lineWidth = 1;

    for (let x = 0; x <= WIDTH; x += 50) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, HEIGHT);
      ctx.stroke();
    }

    for (let y = 0; y <= HEIGHT; y += 50) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(WIDTH, y);
      ctx.stroke();
    }

    // Coordinate axes
    const centerX = WIDTH / 2;
    const centerY = HEIGHT / 2;

    ctx.strokeStyle = "rgba(255,255,255,0.25)";
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(WIDTH, centerY);
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, HEIGHT);
    ctx.stroke();

    // Artwork gradient
    const gradient = ctx.createLinearGradient(100, 100, 800, 500);
    gradient.addColorStop(0, "#8b5cf6");
    gradient.addColorStop(0.5, "#ec4899");
    gradient.addColorStop(1, "#22d3ee");

    try {
      if (renderType === "fractal") {
        drawMandelbrot(ctx);
      } else {
        const compiledEquation = parse(equation).compile();

        const compiledSecondEquation =
          renderType === "parametric"
            ? parse(secondEquation).compile()
            : null;

        ctx.beginPath();
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2.5;
        ctx.shadowColor = "#a78bfa";
        ctx.shadowBlur = 12;

        let started = false;

        if (renderType === "function") {
          // Draw y = f(x)
          for (let px = 0; px <= WIDTH; px += 1) {
            const x = ((px - centerX) / 35);

            const y = compiledEquation.evaluate({ x });

            if (!Number.isFinite(y) || Math.abs(y) > 100) {
              started = false;
              continue;
            }

            const py = centerY - y * 35;

            if (!started) {
              ctx.moveTo(px, py);
              started = true;
            } else {
              ctx.lineTo(px, py);
            }
          }
        }

        if (renderType === "parametric") {
          // Draw x(t), y(t)
          for (let i = 0; i <= 2000; i++) {
            const t = (i / 2000) * Math.PI * 2;

            const x = compiledEquation.evaluate({ t });
            const y = compiledSecondEquation!.evaluate({ t });

            if (
              !Number.isFinite(x) ||
              !Number.isFinite(y) ||
              Math.abs(x) > 100 ||
              Math.abs(y) > 100
            ) {
              started = false;
              continue;
            }

            const px = centerX + x * 150;
            const py = centerY - y * 150;

            if (!started) {
              ctx.moveTo(px, py);
              started = true;
            } else {
              ctx.lineTo(px, py);
            }
          }
        }

        if (renderType === "polar") {
          // Draw r = f(t)
          for (let i = 0; i <= 3000; i++) {
            const t = (i / 3000) * Math.PI * 12;
            const r = compiledEquation.evaluate({ t });

            if (!Number.isFinite(r) || Math.abs(r) > 100) {
              started = false;
              continue;
            }

            const x = r * Math.cos(t);
            const y = r * Math.sin(t);

            const px = centerX + x * 100;
            const py = centerY - y * 100;

            if (!started) {
              ctx.moveTo(px, py);
              started = true;
            } else {
              ctx.lineTo(px, py);
            }
          }
        }

        ctx.stroke();
        ctx.shadowBlur = 0;
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to render this equation."
      );
    }
  }, [equation, secondEquation, renderType]);

  return (
    <div
      style={{
        width: "100%",
        background: "#090912",
        borderRadius: "16px",
        overflow: "hidden",
        border: "1px solid rgba(167,139,250,0.2)",
      }}
    >
      <canvas
        ref={canvasRef}
        width={WIDTH}
        height={HEIGHT}
        style={{
          display: "block",
          width: "100%",
          height: "auto",
        }}
      />

      {error && (
        <div
          style={{
            padding: "14px",
            color: "#fb7185",
            background: "#21121b",
            fontSize: "13px",
          }}
        >
          Rendering error: {error}
        </div>
      )}
    </div>
  );
}

// Dedicated Mandelbrot renderer
function drawMandelbrot(ctx: CanvasRenderingContext2D) {
  const image = ctx.createImageData(WIDTH, HEIGHT);
  const data = image.data;

  const maxIterations = 90;

  for (let py = 0; py < HEIGHT; py++) {
    for (let px = 0; px < WIDTH; px++) {
      const cr = (px / WIDTH) * 3.5 - 2.5;
      const ci = (py / HEIGHT) * 2.4 - 1.2;

      let zr = 0;
      let zi = 0;
      let iterations = 0;

      while (
        zr * zr + zi * zi <= 4 &&
        iterations < maxIterations
      ) {
        const nextZr = zr * zr - zi * zi + cr;
        const nextZi = 2 * zr * zi + ci;

        zr = nextZr;
        zi = nextZi;

        iterations++;
      }

      const index = (py * WIDTH + px) * 4;

      if (iterations === maxIterations) {
        data[index] = 12;
        data[index + 1] = 8;
        data[index + 2] = 28;
      } else {
        const smooth =
          iterations + 1 -
          Math.log2(Math.max(1, Math.log2(zr * zr + zi * zi)));

        const value = Math.max(0, smooth);

        data[index] = Math.min(255, value * 12 + 100);
        data[index + 1] = Math.min(255, value * 5 + 35);
        data[index + 2] = Math.min(255, value * 15 + 150);
      }

      data[index + 3] = 255;
    }
  }

  ctx.putImageData(image, 0, 0);
}

export default EquationCanvas;
