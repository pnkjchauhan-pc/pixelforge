
import { useEffect, useState } from "react";
import { parse } from "mathjs";
import {
  Atom,
  BookOpen,
  Code2,
  Sparkles,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import "./EquationStudio.css";

type RenderType = "function" | "parametric" | "polar" | "fractal";

interface EquationPreset {
  id: string;
  name: string;
  category: string;
  equation: string;
  secondEquation?: string;
  renderType: RenderType;
  description: string;
}

interface EquationStudioProps {
  initialChoice?: "custom" | "famous";
  onGenerate: (
    equation: string,
    secondEquation: string,
    renderType: RenderType,
    title: string
  ) => void;
}

const presets: EquationPreset[] = [
  {
    id: "sine",
    name: "Sine Wave",
    category: "Trigonometry",
    equation: "sin(x)",
    renderType: "function",
    description: "A smooth mathematical wave found throughout nature and physics.",
  },
  {
    id: "interference",
    name: "Wave Interference",
    category: "Physics",
    equation: "sin(x) * cos(x)",
    renderType: "function",
    description: "Combines two waves to create an interference pattern.",
  },
  {
    id: "parabola",
    name: "Parabola",
    category: "Algebra",
    equation: "x^2",
    renderType: "function",
    description: "A classic quadratic curve with a symmetrical shape.",
  },
  {
    id: "lissajous",
    name: "Lissajous Curve",
    category: "Parametric",
    equation: "sin(3*t)",
    secondEquation: "sin(4*t)",
    renderType: "parametric",
    description: "Elegant curves formed by combining oscillations.",
  },
  {
    id: "circle",
    name: "Circle",
    category: "Geometry",
    equation: "cos(t)",
    secondEquation: "sin(t)",
    renderType: "parametric",
    description: "A closed curve with constant distance from its centre.",
  },
  {
    id: "spiral",
    name: "Archimedean Spiral",
    category: "Geometry",
    equation: "0.15*t",
    renderType: "polar",
    description: "A spiral whose distance from the centre increases steadily.",
  },
  {
    id: "rose",
    name: "Rose Curve",
    category: "Trigonometry",
    equation: "3*cos(5*t)",
    renderType: "polar",
    description: "A flower-like mathematical curve with repeating petals.",
  },
  {
    id: "mandelbrot",
    name: "Mandelbrot Set",
    category: "Fractals",
    equation: "z = z^2 + c",
    renderType: "fractal",
    description: "A famous fractal generated through repeated complex-number calculations.",
  },
];

function EquationStudio({
  initialChoice = "famous",
  onGenerate,
}: EquationStudioProps) {
  const [selectedPreset, setSelectedPreset] = useState(
    initialChoice === "custom" ? "custom" : "sine"
  );

  const [equation, setEquation] = useState(
    initialChoice === "custom" ? "" : "sin(x)"
  );

  const [secondEquation, setSecondEquation] = useState("");
  const [renderType, setRenderType] = useState<RenderType>("function");

  const [title, setTitle] = useState(
    initialChoice === "custom" ? "My Equation" : "Sine Wave"
  );

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"error" | "success" | "">("");

  useEffect(() => {
    if (initialChoice === "custom") {
      setSelectedPreset("custom");
      setEquation("");
      setSecondEquation("");
      setRenderType("function");
      setTitle("My Equation");
    } else {
      setSelectedPreset("sine");
      setEquation("sin(x)");
      setSecondEquation("");
      setRenderType("function");
      setTitle("Sine Wave");
    }

    setMessage("");
    setMessageType("");
  }, [initialChoice]);

  const selectPreset = (preset: EquationPreset) => {
    setSelectedPreset(preset.id);
    setEquation(preset.equation);
    setSecondEquation(preset.secondEquation || "");
    setRenderType(preset.renderType);
    setTitle(preset.name);
    setMessage("");
    setMessageType("");
  };

  const validateEquation = (expression: string) => {
    if (!expression.trim()) {
      throw new Error("Please enter an equation.");
    }

    if (expression.includes("=")) {
      throw new Error("Enter only the expression, without an equals sign.");
    }

    parse(expression);
  };

  const generate = () => {
    try {
      if (renderType !== "fractal") {
        validateEquation(equation);
      }

      if (renderType === "parametric") {
        validateEquation(secondEquation);
      }

      if (!title.trim()) {
        throw new Error("Please enter a title for your artwork.");
      }

      onGenerate(
        equation,
        secondEquation,
        renderType,
        title.trim()
      );

      setMessage("Artwork generated successfully!");
      setMessageType("success");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Invalid equation."
      );
      setMessageType("error");
    }
  };

  const renderMessage = () => {
    if (!message) return null;

    return (
      <div className={`equation-message ${messageType}`}>
        {messageType === "error" ? (
          <AlertCircle size={17} />
        ) : (
          <CheckCircle2 size={17} />
        )}
        <span>{message}</span>
      </div>
    );
  };

  return (
    <div className="equation-studio">
      <div className="equation-heading">
        <div className="equation-heading-icon">
          <Atom size={22} />
        </div>

        <div>
          <div className="equation-eyebrow">
            MATHEMATICAL ART ENGINE
          </div>

          <h2>
            {initialChoice === "custom"
              ? "Create Your Equation"
              : "Explore Famous Equations"}
          </h2>

          <p>
            {initialChoice === "custom"
              ? "Start with your imagination. Build artwork from your own mathematics."
              : "Discover beautiful mathematical expressions and turn them into art."}
          </p>
        </div>
      </div>

      {initialChoice === "custom" ? (
        <section className="equation-workbench custom-workbench">
          <div className="equation-section-title">
            <Code2 size={17} />
            <span>Your Creative Workspace</span>
          </div>

          <p className="equation-description">
            Write a mathematical expression and give your creation a name.
            Experiment with functions, parametric curves and polar equations.
          </p>

          <label className="equation-label">Equation Type</label>

          <select
            className="equation-select"
            value={renderType}
            onChange={(event) => {
              setRenderType(event.target.value as RenderType);
              setMessage("");
            }}
          >
            <option value="function">Function — y = f(x)</option>
            <option value="parametric">Parametric — x(t), y(t)</option>
            <option value="polar">Polar — r = f(t)</option>
            <option value="fractal">Fractal — Mandelbrot</option>
          </select>

          <label className="equation-label">
            {renderType === "parametric"
              ? "X Equation (use t)"
              : renderType === "polar"
                ? "Radius Equation (use t)"
                : renderType === "fractal"
                  ? "Fractal Equation"
                  : "Mathematical Expression (use x)"}
          </label>

          <input
            className="equation-input"
            value={equation}
            onChange={(event) => {
              setEquation(event.target.value);
              setSelectedPreset("custom");
              setMessage("");
            }}
            placeholder={
              renderType === "parametric"
                ? "Example: sin(3*t)"
                : renderType === "polar"
                  ? "Example: 2*cos(5*t)"
                  : renderType === "fractal"
                    ? "Mandelbrot set is generated automatically"
                    : "Example: sin(x) * cos(x)"
            }
            disabled={renderType === "fractal"}
          />

          {renderType === "parametric" && (
            <>
              <label className="equation-label">
                Y Equation (use t)
              </label>

              <input
                className="equation-input"
                value={secondEquation}
                onChange={(event) => {
                  setSecondEquation(event.target.value);
                  setMessage("");
                }}
                placeholder="Example: cos(4*t)"
              />
            </>
          )}

          <label className="equation-label">Artwork Name</label>

          <input
            className="equation-name-input"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Give your artwork a name"
          />

          {renderMessage()}

          <button
            className="equation-generate-button"
            onClick={generate}
            type="button"
          >
            <Sparkles size={18} />
            Generate Artwork
          </button>

          <div className="equation-hint">
            <AlertCircle size={15} />
            <span>
              Supported functions include sin, cos, tan, sqrt, log,
              exp and standard mathematical operators.
            </span>
          </div>
        </section>
      ) : (
        <div className="equation-layout">
          <aside className="equation-library">
            <div className="equation-section-title">
              <BookOpen size={17} />
              <span>Equation Library</span>
            </div>

            <div className="equation-preset-list">
              {presets.map((preset) => (
                <button
                  key={preset.id}
                  className={`equation-preset ${
                    selectedPreset === preset.id ? "selected" : ""
                  }`}
                  onClick={() => selectPreset(preset)}
                  type="button"
                >
                  <span className="preset-name">{preset.name}</span>
                  <span className="preset-category">{preset.category}</span>
                  <span className="preset-equation">
                    {preset.equation}
                    {preset.secondEquation
                      ? ` , ${preset.secondEquation}`
                      : ""}
                  </span>
                </button>
              ))}
            </div>
          </aside>

          <section className="equation-workbench">
            <div className="equation-section-title">
              <Code2 size={17} />
              <span>Equation Workbench</span>
            </div>

            <p className="equation-description">
              {presets.find((preset) => preset.id === selectedPreset)
                ?.description || "Customize your mathematical expression."}
            </p>

            <label className="equation-label">Equation Type</label>

            <select
              className="equation-select"
              value={renderType}
              onChange={(event) => {
                setRenderType(event.target.value as RenderType);
                setMessage("");
              }}
            >
              <option value="function">Function — y = f(x)</option>
              <option value="parametric">Parametric — x(t), y(t)</option>
              <option value="polar">Polar — r = f(t)</option>
              <option value="fractal">Fractal — Mandelbrot</option>
            </select>

            <label className="equation-label">
              {renderType === "parametric"
                ? "X Equation (use t)"
                : renderType === "polar"
                  ? "Radius Equation (use t)"
                  : renderType === "fractal"
                    ? "Fractal Equation"
                    : "Mathematical Expression (use x)"}
            </label>

            <input
              className="equation-input"
              value={equation}
              onChange={(event) => {
                setEquation(event.target.value);
                setSelectedPreset("custom");
                setMessage("");
              }}
              placeholder="Enter your mathematical expression"
              disabled={renderType === "fractal"}
            />

            {renderType === "parametric" && (
              <>
                <label className="equation-label">
                  Y Equation (use t)
                </label>

                <input
                  className="equation-input"
                  value={secondEquation}
                  onChange={(event) => {
                    setSecondEquation(event.target.value);
                    setSelectedPreset("custom");
                    setMessage("");
                  }}
                  placeholder="Example: cos(4*t)"
                />
              </>
            )}

            <label className="equation-label">Artwork Name</label>

            <input
              className="equation-name-input"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Give your artwork a name"
            />

            {renderMessage()}

            <button
              className="equation-generate-button"
              onClick={generate}
              type="button"
            >
              <Sparkles size={18} />
              Generate Artwork
            </button>

            <div className="equation-hint">
              <AlertCircle size={15} />
              <span>
                Select an equation from the library, customize it,
                and create your artwork.
              </span>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

export default EquationStudio;
