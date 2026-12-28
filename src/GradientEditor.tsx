
import "./GradientEditor.css";
import { Palette, Plus, RotateCcw } from "lucide-react";

interface GradientEditorProps {
  colors: string[];
  onColorsChange: (colors: string[]) => void;
}

const defaultColors = ["#8b5cf6", "#ec4899", "#06b6d4"];

export default function GradientEditor({
  colors,
  onColorsChange,
}: GradientEditorProps) {
  const updateColor = (index: number, value: string) => {
    const updatedColors = [...colors];
    updatedColors[index] = value;
    onColorsChange(updatedColors);
  };

  const addColor = () => {
    if (colors.length >= 6) return;

    onColorsChange([...colors, "#f59e0b"]);
  };

  const removeColor = (index: number) => {
    if (colors.length <= 2) return;

    onColorsChange(colors.filter((_, i) => i !== index));
  };

  const resetColors = () => {
    onColorsChange([...defaultColors]);
  };

  const gradient = `linear-gradient(90deg, ${colors.join(", ")})`;

  return (
    <div className="gradient-editor">
      <div className="gradient-editor-heading">
        <div className="gradient-editor-title">
          <Palette size={16} />
          <span>Custom Gradient</span>
        </div>

        <button
          className="gradient-reset-button"
          onClick={resetColors}
          title="Reset gradient"
        >
          <RotateCcw size={14} />
          Reset
        </button>
      </div>

      <div
        className="gradient-preview"
        style={{ background: gradient }}
      />

      <div className="gradient-color-list">
        {colors.map((color, index) => (
          <div className="gradient-color-item" key={index}>
            <div className="gradient-color-picker">
              <input
                type="color"
                value={color}
                onChange={(event) =>
                  updateColor(index, event.target.value)
                }
                aria-label={`Gradient color ${index + 1}`}
              />
            </div>

            <span>{color.toUpperCase()}</span>

            {colors.length > 2 && (
              <button
                className="gradient-remove-button"
                onClick={() => removeColor(index)}
                title="Remove color"
              >
                ×
              </button>
            )}
          </div>
        ))}
      </div>

      <button
        className="gradient-add-button"
        onClick={addColor}
        disabled={colors.length >= 6}
      >
        <Plus size={15} />
        Add Color Stop
      </button>

      <p className="gradient-editor-hint">
        Choose 2–6 colours to create your own gradient.
      </p>
    </div>
  );
}
