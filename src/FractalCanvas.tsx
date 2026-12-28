
import { useEffect, useRef } from "react";

interface FractalCanvasProps {
  complexity: number;
  palette: string;
  scale: number;
  seed: number;
  customColors?: string[];
}

const palettes: Record<string, string[]> = {
  purple: ["#080612", "#302060", "#8859e9", "#d7a7ff", "#ffffff"],
  sunset: ["#160b20", "#8c2454", "#f05a28", "#ffbd59", "#fff2d0"],
  ocean: ["#061526", "#075985", "#0891b2", "#67e8f9", "#ffffff"],
  forest: ["#071b16", "#14532d", "#16a34a", "#86efac", "#ffffff"],
  mono: ["#050505", "#404040", "#858585", "#cccccc", "#ffffff"],
};

function interpolateColor(
  iteration: number,
  maxIterations: number,
  colors: string[]
) {
  if (iteration >= maxIterations) {
    return [5, 4, 11];
  }

  const t = iteration / maxIterations;
  const position = t * (colors.length - 1);
  const index = Math.floor(position);
  const fraction = position - index;

  const first = colors[index];
  const second = colors[Math.min(index + 1, colors.length - 1)];

  return [0, 1, 2].map((channel) => {
    const start = parseInt(
      first.slice(1 + channel * 2, 3 + channel * 2),
      16
    );

    const end = parseInt(
      second.slice(1 + channel * 2, 3 + channel * 2),
      16
    );

    return Math.round(start + (end - start) * fraction);
  });
}

export default function FractalCanvas({
  complexity,
  palette,
  scale,
  seed,
  customColors = [],
}: FractalCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const width = 900;
    const height = 600;

    canvas.width = width;
    canvas.height = height;

    const image = context.createImageData(width, height);

    const colors =
      palette === "custom" && customColors.length >= 2
        ? customColors
        : palettes[palette] ?? palettes.purple;

    const maxIterations = Math.round(40 + complexity * 2);

    const zoom = Math.pow(2, scale / 20);
    const centerX = -0.5 + ((seed % 100) / 1000);
    const centerY = 0;

    for (let py = 0; py < height; py++) {
      for (let px = 0; px < width; px++) {
        const x0 =
          (px / width - 0.5) * (3.5 / zoom) + centerX;

        const y0 =
          (py / height - 0.5) * (2.4 / zoom) + centerY;

        let x = 0;
        let y = 0;
        let iteration = 0;

        while (
          x * x + y * y <= 4 &&
          iteration < maxIterations
        ) {
          const xtemp = x * x - y * y + x0;

          y = 2 * x * y + y0;
          x = xtemp;

          iteration++;
        }

        const [r, g, b] = interpolateColor(
          iteration,
          maxIterations,
          colors
        );

        const index = (py * width + px) * 4;

        image.data[index] = r;
        image.data[index + 1] = g;
        image.data[index + 2] = b;
        image.data[index + 3] = 255;
      }
    }

    context.putImageData(image, 0, 0);
  }, [complexity, palette, scale, seed, customColors]);

  return (
    <canvas
      ref={canvasRef}
      className="fractal-canvas"
      aria-label="Mandelbrot fractal artwork"
    />
  );
}
