
import {
  ZoomIn,
  ZoomOut,
  Maximize,
  RotateCcw,
} from "lucide-react";

import "./CanvasTools.css";

interface CanvasToolsProps {
  zoom: number;
  onZoomChange: (value: number) => void;
  background: string;
  onBackgroundChange: (value: string) => void;
}

export default function CanvasTools({
  zoom,
  onZoomChange,
  background,
  onBackgroundChange,
}: CanvasToolsProps) {
  const handleZoomIn = () => {
    onZoomChange(Math.min(zoom + 10, 200));
  };

  const handleZoomOut = () => {
    onZoomChange(Math.max(zoom - 10, 50));
  };

  const resetZoom = () => {
    onZoomChange(100);
  };

  const toggleFullscreen = async () => {
    const canvasPanel = document.querySelector(".canvas-panel");

    if (!canvasPanel) return;

    try {
      if (!document.fullscreenElement) {
        await canvasPanel.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.error("Fullscreen could not be activated:", error);
    }
  };

  return (
    <div className="canvas-tools">
      <div className="canvas-zoom-controls">
        <button
          className="canvas-tool-button"
          onClick={handleZoomOut}
          title="Zoom out"
          disabled={zoom <= 50}
        >
          <ZoomOut size={16} />
        </button>

        <span className="zoom-value">{zoom}%</span>

        <button
          className="canvas-tool-button"
          onClick={handleZoomIn}
          title="Zoom in"
          disabled={zoom >= 200}
        >
          <ZoomIn size={16} />
        </button>

        <button
          className="canvas-tool-button"
          onClick={resetZoom}
          title="Reset zoom"
        >
          <RotateCcw size={15} />
        </button>
      </div>

      <div className="canvas-background-control">
        <span>Background</span>

        <select
          value={background}
          onChange={(event) => onBackgroundChange(event.target.value)}
        >
          <option value="dark">Dark</option>
          <option value="black">Pure Black</option>
          <option value="navy">Deep Navy</option>
          <option value="light">Light</option>
        </select>
      </div>

      <button
        className="canvas-tool-button fullscreen-button"
        onClick={toggleFullscreen}
        title="Toggle fullscreen"
      >
        <Maximize size={16} />
        <span>Fullscreen</span>
      </button>
    </div>
  );
}
