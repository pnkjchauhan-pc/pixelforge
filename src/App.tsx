
import { useEffect, useState } from "react";

import {
  Aperture,
  Compass,
  Image,
  Settings,
  Sparkles,
  Download,
  Shuffle,
  Plus,
  ChevronDown,
  SlidersHorizontal,
  Layers,
  Palette,
  WandSparkles,
  Orbit,
  Shapes,
  Trash2,
  Home,
} from "lucide-react";

import FractalCanvas from "./FractalCanvas";
import ParticleCanvas from "./ParticleCanvas";
import GeometryCanvas from "./GeometryCanvas";
import CanvasTools from "./CanvasTools";
import GradientEditor from "./GradientEditor";
import WelcomeScreen from "./WelcomeScreen";
import EquationStudio from "./EquationStudio";
import EquationCanvas from "./EquationCanvas";

import "./App.css";

type ArtMode = "fractal" | "particles" | "geometry";
type EquationChoice = "custom" | "famous";
type EquationRenderType = "function" | "parametric" | "polar" | "fractal";

interface Artwork {
  id: number;
  name: string;
  image: string;
  mode: ArtMode;
  pattern: string;
  palette: string;
  complexity: number;
  density: number;
  scale: number;
  seed: number;
  date: string;
  customColors?: string[];
}

const defaultCustomColors = ["#8b5cf6", "#ec4899", "#06b6d4"];

const backgrounds: Record<string, string> = {
  dark: "#080812",
  black: "#000000",
  navy: "#071426",
  light: "#e8e8f0",
};

function App() {
  // WELCOME SCREEN AND NAVIGATION
  const [showWelcome, setShowWelcome] = useState(true);
  const [equationChoice, setEquationChoice] =
    useState<EquationChoice>("famous");

  const [activeTab, setActiveTab] = useState("Studio");
  const [mode, setMode] = useState<ArtMode>("fractal");

  // GENERATED EQUATION
  const [generatedEquation, setGeneratedEquation] = useState<{
    equation: string;
    secondEquation: string;
    renderType: EquationRenderType;
    title: string;
  } | null>(null);

  // ARTWORK SETTINGS
  const [complexity, setComplexity] = useState(75);
  const [density, setDensity] = useState(60);
  const [scale, setScale] = useState(0);
  const [palette, setPalette] = useState("purple");
  const [seed, setSeed] = useState(1);
  const [pattern, setPattern] = useState("spiral");

  const [zoom, setZoom] = useState(100);
  const [canvasBackground, setCanvasBackground] = useState("dark");

  const [customColors, setCustomColors] = useState<string[]>(
    defaultCustomColors
  );

  // SAVED GALLERY
  const [savedArtworks, setSavedArtworks] = useState<Artwork[]>(() => {
    try {
      const saved = localStorage.getItem("pixelforge-gallery");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        "pixelforge-gallery",
        JSON.stringify(savedArtworks)
      );
    } catch {
      console.warn("Gallery storage limit reached.");
    }
  }, [savedArtworks]);

  // NAVIGATION
  const chooseCreationMethod = (choice: EquationChoice) => {
    setEquationChoice(choice);
    setGeneratedEquation(null);
    setShowWelcome(false);
    setActiveTab("Equations");
  };

  const goHome = () => {
    setShowWelcome(true);
    setActiveTab("Studio");
  };

  // ARTWORK FUNCTIONS
  const randomize = () => {
    const palettes = ["purple", "sunset", "ocean", "forest", "mono"];
    const patterns = ["spiral", "fibonacci", "symmetry", "wave"];

    setSeed(Math.floor(Math.random() * 10000));
    setPalette(palettes[Math.floor(Math.random() * palettes.length)]);
    setComplexity(30 + Math.floor(Math.random() * 70));
    setDensity(20 + Math.floor(Math.random() * 80));
    setScale(Math.floor(Math.random() * 30));
    setPattern(patterns[Math.floor(Math.random() * patterns.length)]);
  };

  const generateArtwork = () => {
    setSeed((previous) => previous + 1);
  };

  const getCurrentCanvas = () => {
    return document.querySelector(
      ".fractal-canvas"
    ) as HTMLCanvasElement | null;
  };

  const saveArtwork = () => {
    const canvas = getCurrentCanvas();

    if (!canvas) {
      alert("No artwork found to save.");
      return;
    }

    if (savedArtworks.length >= 15) {
      alert("Your gallery is full. Delete an artwork before saving another.");
      return;
    }

    try {
      const image = canvas.toDataURL("image/png");

      const newArtwork: Artwork = {
        id: Date.now(),
        name: `${
          mode === "fractal"
            ? "Fractal"
            : mode === "particles"
              ? "Particle"
              : pattern
        } Artwork`,
        image,
        mode,
        pattern,
        palette,
        complexity,
        density,
        scale,
        seed,
        date: new Date().toLocaleDateString(),
        customColors: [...customColors],
      };

      setSavedArtworks((previous) => [newArtwork, ...previous]);
      alert("Artwork saved to your gallery!");
    } catch {
      alert("Could not save this artwork. Please try again.");
    }
  };

  const deleteArtwork = (id: number) => {
    setSavedArtworks((previous) =>
      previous.filter((artwork) => artwork.id !== id)
    );
  };

  const openArtwork = (artwork: Artwork) => {
    setMode(artwork.mode);
    setPattern(artwork.pattern);
    setPalette(artwork.palette);
    setComplexity(artwork.complexity);
    setDensity(artwork.density);
    setScale(artwork.scale);
    setSeed(artwork.seed);
    setCustomColors(artwork.customColors ?? defaultCustomColors);
    setZoom(100);
    setActiveTab("Studio");
  };

  const downloadArtwork = (artwork: Artwork) => {
    const link = document.createElement("a");
    link.download = `pixelforge-${artwork.id}.png`;
    link.href = artwork.image;
    link.click();
  };

  const exportArtwork = () => {
    const canvas = getCurrentCanvas();

    if (!canvas) return;

    const link = document.createElement("a");
    link.download = `pixelforge-${mode}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const modeName = {
    fractal: "Mandelbrot Set",
    particles: "Mathematical Flow Field",
    geometry: `${pattern.charAt(0).toUpperCase()}${pattern.slice(1)} Geometry`,
  };

  // WELCOME SCREEN
  if (showWelcome) {
    return <WelcomeScreen onChoose={chooseCreationMethod} />;
  }

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div
          className="brand"
          onClick={goHome}
          style={{ cursor: "pointer" }}
          title="Return to home"
        >
          <div className="brand-icon">
            <Aperture size={23} />
          </div>

          <div>
            <h2>PIXELFORGE</h2>
            <span>GENERATIVE ART STUDIO</span>
          </div>
        </div>

        <div className="sidebar-section">
          <p className="section-label">WORKSPACE</p>

          {[
            { name: "Studio", icon: <Aperture size={18} /> },
            { name: "Explore", icon: <Compass size={18} /> },
            { name: "Gallery", icon: <Image size={18} /> },
          ].map((item) => (
            <button
              key={item.name}
              className={`nav-item ${
                activeTab === item.name ? "active" : ""
              }`}
              onClick={() => setActiveTab(item.name)}
            >
              {item.icon}
              <span>{item.name}</span>
            </button>
          ))}
        </div>

        <div className="sidebar-bottom">
          <button className="nav-item" onClick={goHome}>
            <Home size={18} />
            <span>Home</span>
          </button>

          <button className="nav-item">
            <Settings size={18} />
            <span>Settings</span>
          </button>

          <div className="profile">
            <div className="avatar">P</div>
            <div>
              <strong>Creative Studio</strong>
              <span>Free workspace</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div>
            <span className="breadcrumb">WORKSPACE /</span>
            <strong>{activeTab}</strong>
          </div>

          <div className="top-actions">
            <span className="status">
              <span className="status-dot"></span>
              ENGINE READY
            </span>

            <button className="icon-button" onClick={goHome} title="Home">
              <Home size={18} />
            </button>

            <button
              className="new-project"
              onClick={() => {
                setActiveTab("Studio");
                randomize();
              }}
            >
              <Plus size={17} />
              New artwork
            </button>
          </div>
        </header>

        {/* EQUATION STUDIO */}
        {activeTab === "Equations" ? (
          <section className="workspace">
            <div className="heading-row">
              <div>
                <p className="eyebrow">
                  {equationChoice === "custom"
                    ? "YOUR MATHEMATICAL CREATION"
                    : "DISCOVER MATHEMATICS"}
                </p>

                <h1>
                  Equation <span>Studio.</span>
                </h1>

                <p className="subtitle">
                  {equationChoice === "custom"
                    ? "Bring your own mathematical ideas to life."
                    : "Explore famous equations and turn them into artwork."}
                </p>
              </div>

              <button className="new-project" onClick={goHome}>
                <Home size={16} />
                Back to Home
              </button>
            </div>

            <EquationStudio
              initialChoice={equationChoice}
              onGenerate={(equation, secondEquation, renderType, title) => {
                setGeneratedEquation({
                  equation,
                  secondEquation,
                  renderType,
                  title,
                });
              }}
            />

            {/* ACTUAL EQUATION ARTWORK */}
            {generatedEquation && (
              <div
                style={{
                  marginTop: "25px",
                  padding: "20px",
                  background: "#11121a",
                  border: "1px solid #343541",
                  borderRadius: "14px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "12px",
                    marginBottom: "18px",
                  }}
                >
                  <div>
                    <p
                      style={{
                        color: "#a78bfa",
                        fontSize: "10px",
                        letterSpacing: "2px",
                        margin: "0 0 7px",
                      }}
                    >
                      GENERATED MATHEMATICAL ART
                    </p>

                    <h2 style={{ margin: 0, color: "#eeeef4" }}>
                      {generatedEquation.title}
                    </h2>

                    <p
                      style={{
                        color: "#9292a3",
                        fontSize: "12px",
                        margin: "7px 0 0",
                      }}
                    >
                      {generatedEquation.equation}
                      {generatedEquation.secondEquation
                        ? ` , ${generatedEquation.secondEquation}`
                        : ""}
                    </p>
                  </div>

                  <span
                    style={{
                      padding: "7px 11px",
                      borderRadius: "20px",
                      background: "#30234a",
                      color: "#c4aaff",
                      fontSize: "10px",
                    }}
                  >
                    {generatedEquation.renderType.toUpperCase()}
                  </span>
                </div>

                <EquationCanvas
                  equation={generatedEquation.equation}
                  secondEquation={generatedEquation.secondEquation}
                  renderType={generatedEquation.renderType}
                />
              </div>
            )}
          </section>
        ) : activeTab === "Gallery" ? (
          /* GALLERY */
          <section className="workspace">
            <div className="heading-row">
              <div>
                <p className="eyebrow">YOUR COLLECTION</p>
                <h1>
                  Your creative <span>universe.</span>
                </h1>
                <p className="subtitle">
                  Every saved experiment, collected in one place.
                </p>
              </div>

              <div className="heading-badge">
                <Image size={16} />
                {savedArtworks.length} / 15 ARTWORKS
              </div>
            </div>

            {savedArtworks.length === 0 ? (
              <div
                style={{
                  minHeight: "350px",
                  border: "1px dashed #414050",
                  borderRadius: "14px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "14px",
                  textAlign: "center",
                  padding: "30px",
                }}
              >
                <Image size={42} color="#a78bfa" />
                <h2 style={{ margin: 0 }}>Your gallery is empty</h2>

                <p style={{ color: "#89899b", fontSize: "13px" }}>
                  Generate something beautiful in the Studio and save it here.
                </p>

                <button
                  className="generate-button"
                  onClick={() => setActiveTab("Studio")}
                  style={{
                    border: "none",
                    padding: "12px 18px",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  <Aperture size={16} />
                  Open Studio
                </button>
              </div>
            ) : (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                  gap: "20px",
                }}
              >
                {savedArtworks.map((artwork) => (
                  <div
                    key={artwork.id}
                    style={{
                      background: "#11121a",
                      border: "1px solid #292a35",
                      borderRadius: "12px",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={artwork.image}
                      alt={artwork.name}
                      style={{
                        width: "100%",
                        aspectRatio: "3 / 2",
                        objectFit: "cover",
                        display: "block",
                        background: "#080812",
                      }}
                    />

                    <div style={{ padding: "15px" }}>
                      <strong style={{ fontSize: "13px" }}>
                        {artwork.name}
                      </strong>

                      <p
                        style={{
                          color: "#9292a3",
                          fontSize: "11px",
                          margin: "8px 0",
                        }}
                      >
                        {artwork.mode.toUpperCase()} ·{" "}
                        {artwork.palette.toUpperCase()}
                      </p>

                      <p
                        style={{
                          color: "#77798b",
                          fontSize: "10px",
                          marginBottom: "14px",
                        }}
                      >
                        Saved on {artwork.date}
                      </p>

                      <div style={{ display: "flex", gap: "7px" }}>
                        <button
                          onClick={() => openArtwork(artwork)}
                          style={{
                            flex: 1,
                            background: "#8859e9",
                            color: "white",
                            border: "none",
                            borderRadius: "7px",
                            padding: "9px 5px",
                            cursor: "pointer",
                            fontSize: "10px",
                          }}
                        >
                          Open in Studio
                        </button>

                        <button
                          title="Download artwork"
                          onClick={() => downloadArtwork(artwork)}
                          className="icon-button"
                        >
                          <Download size={15} />
                        </button>

                        <button
                          title="Delete artwork"
                          onClick={() => deleteArtwork(artwork.id)}
                          className="icon-button"
                          style={{ color: "#fb7185" }}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        ) : activeTab === "Explore" ? (
          /* EXPLORE */
          <section className="workspace">
            <div className="heading-row">
              <div>
                <p className="eyebrow">DISCOVER</p>
                <h1>
                  Explore the <span>possibilities.</span>
                </h1>
                <p className="subtitle">
                  Choose a mathematical engine and start creating.
                </p>
              </div>
            </div>

            <div className="editor-layout">
              {[
                {
                  title: "Fractal Studio",
                  description:
                    "Discover the beauty of Mandelbrot mathematics.",
                  icon: <Aperture size={30} />,
                  type: "fractal" as ArtMode,
                },
                {
                  title: "Particle Universe",
                  description:
                    "Create flowing trails using mathematical fields.",
                  icon: <Orbit size={30} />,
                  type: "particles" as ArtMode,
                },
                {
                  title: "Geometry Lab",
                  description:
                    "Experiment with spirals, waves and symmetry.",
                  icon: <Shapes size={30} />,
                  type: "geometry" as ArtMode,
                },
              ].map((item) => (
                <button
                  key={item.type}
                  onClick={() => {
                    setMode(item.type);
                    setActiveTab("Studio");
                  }}
                  style={{
                    background: "#151520",
                    color: "#eeeef4",
                    border: "1px solid #343541",
                    borderRadius: "12px",
                    padding: "25px",
                    textAlign: "left",
                    cursor: "pointer",
                  }}
                >
                  <div style={{ color: "#b49aff", marginBottom: "18px" }}>
                    {item.icon}
                  </div>

                  <strong>{item.title}</strong>

                  <p style={{ color: "#9292a3", fontSize: "12px" }}>
                    {item.description}
                  </p>

                  <span style={{ color: "#b49aff", fontSize: "11px" }}>
                    OPEN ENGINE →
                  </span>
                </button>
              ))}
            </div>
          </section>
        ) : (
          /* MAIN STUDIO */
          <section className="workspace">
            <div className="heading-row">
              <div>
                <p className="eyebrow">CREATIVE PLAYGROUND</p>
                <h1>
                  Create something <span>unexpected.</span>
                </h1>
                <p className="subtitle">
                  Turn mathematical patterns into extraordinary visual art.
                </p>
              </div>

              <div className="heading-badge">
                <Sparkles size={16} />
                GENERATIVE ENGINE
              </div>
            </div>

            <div className="editor-layout">
              <section className="canvas-panel">
                <div className="canvas-toolbar">
                  <div>
                    <Layers size={16} />
                    <span>ARTBOARD</span>
                    <ChevronDown size={14} />
                  </div>

                  <span className="canvas-resolution">900 × 600</span>
                </div>

                <CanvasTools
                  zoom={zoom}
                  onZoomChange={setZoom}
                  background={canvasBackground}
                  onBackgroundChange={setCanvasBackground}
                />

                <div
                  className="art-canvas"
                  style={{
                    background:
                      backgrounds[canvasBackground] || backgrounds.dark,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <div
                      style={{
                        width: "100%",
                        height: "100%",
                        transform: `scale(${zoom / 100})`,
                        transformOrigin: "center center",
                        transition: "transform 0.2s ease",
                      }}
                    >
                      {mode === "fractal" && (
                        <FractalCanvas
                          complexity={complexity}
                          palette={palette}
                          scale={scale}
                          seed={seed}
                          customColors={customColors}
                        />
                      )}

                      {mode === "particles" && (
                        <ParticleCanvas
                          density={density}
                          palette={palette}
                          seed={seed}
                          customColors={customColors}
                        />
                      )}

                      {mode === "geometry" && (
                        <GeometryCanvas
                          pattern={pattern}
                          complexity={complexity}
                          palette={palette}
                          seed={seed}
                          customColors={customColors}
                        />
                      )}
                    </div>
                  </div>

                  <div className="canvas-caption">
                    <span>
                      {mode === "fractal"
                        ? "MANDELBROT FRACTAL"
                        : mode === "particles"
                          ? "PARTICLE FLOW FIELD"
                          : `${pattern.toUpperCase()} GEOMETRY`}
                    </span>

                    <span>
                      {mode === "particles" ? "LIVE ANIMATION" : "LIVE RENDER"}
                    </span>
                  </div>
                </div>

                <div className="canvas-footer">
                  <span>PROCEDURAL ARTWORK</span>
                  <span>ZOOM: {zoom}%</span>
                </div>
              </section>

              {/* PARAMETERS */}
              <aside className="controls-panel">
                <div className="controls-heading">
                  <div>
                    <p className="eyebrow">CUSTOMIZE</p>
                    <h3>Parameters</h3>
                  </div>

                  <SlidersHorizontal size={19} />
                </div>

                <div className="control-group">
                  <label>
                    <WandSparkles size={15} />
                    Generation mode
                  </label>

                  <div className="algorithm-box">
                    {([
                      ["fractal", "Fractal", <Aperture size={16} />],
                      ["particles", "Particles", <Orbit size={16} />],
                      ["geometry", "Geometry", <Shapes size={16} />],
                    ] as const).map(([type, label, icon]) => (
                      <button
                        key={type}
                        onClick={() => setMode(type)}
                        style={{
                          flex: 1,
                          border: "none",
                          background:
                            mode === type ? "#30234a" : "transparent",
                          color: mode === type ? "#c4aaff" : "#9292a3",
                          padding: "10px 4px",
                          borderRadius: "7px",
                          cursor: "pointer",
                          fontSize: "10px",
                        }}
                      >
                        {icon}
                        <br />
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {mode === "geometry" && (
                  <div className="control-group">
                    <label>Geometry pattern</label>

                    <select
                      value={pattern}
                      onChange={(e) => setPattern(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "11px",
                        borderRadius: "8px",
                        border: "1px solid #343541",
                        background: "#191a25",
                        color: "#ddd",
                        cursor: "pointer",
                      }}
                    >
                      <option value="spiral">Golden Spiral</option>
                      <option value="fibonacci">Fibonacci Pattern</option>
                      <option value="symmetry">Radial Symmetry</option>
                      <option value="wave">Flowing Waves</option>
                    </select>
                  </div>
                )}

                {/* PRESET PALETTES */}
                <div className="control-group">
                  <label>
                    <Palette size={15} />
                    Color palette
                  </label>

                  <div className="color-options">
                    {["purple", "sunset", "ocean", "forest", "mono"].map(
                      (color) => (
                        <button
                          key={color}
                          className={`color-choice ${color} ${
                            palette === color ? "selected" : ""
                          }`}
                          onClick={() => setPalette(color)}
                          title={color}
                        />
                      )
                    )}
                  </div>

                  <button
                    onClick={() => setPalette("custom")}
                    style={{
                      width: "100%",
                      marginTop: "12px",
                      padding: "11px",
                      borderRadius: "8px",
                      border:
                        palette === "custom"
                          ? "1px solid #c4aaff"
                          : "1px solid #343541",
                      background:
                        palette === "custom" ? "#30234a" : "#191a25",
                      color: "#eeeef4",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "9px",
                    }}
                  >
                    <span
                      style={{
                        width: "55px",
                        height: "15px",
                        borderRadius: "5px",
                        background: `linear-gradient(90deg, ${customColors.join(", ")})`,
                      }}
                    />
                    Custom gradient
                  </button>
                </div>

                {/* GRADIENT EDITOR */}
                <div className="control-group">
                  <GradientEditor
                    colors={customColors}
                    onColorsChange={(colors) => {
                      setCustomColors(colors);
                      setPalette("custom");
                    }}
                  />
                </div>

                {/* FRACTAL SETTINGS */}
                {mode === "fractal" && (
                  <>
                    <div className="control-group">
                      <label>
                        Complexity <span>{complexity}%</span>
                      </label>

                      <input
                        type="range"
                        min="10"
                        max="100"
                        value={complexity}
                        onChange={(e) =>
                          setComplexity(Number(e.target.value))
                        }
                      />
                    </div>

                    <div className="control-group">
                      <label>
                        Fractal depth <span>{scale}%</span>
                      </label>

                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={scale}
                        onChange={(e) => setScale(Number(e.target.value))}
                      />
                    </div>
                  </>
                )}

                {/* PARTICLE SETTINGS */}
                {mode === "particles" && (
                  <div className="control-group">
                    <label>
                      Particle density <span>{density}%</span>
                    </label>

                    <input
                      type="range"
                      min="10"
                      max="100"
                      value={density}
                      onChange={(e) =>
                        setDensity(Number(e.target.value))
                      }
                    />
                  </div>
                )}

                {/* GEOMETRY SETTINGS */}
                {mode === "geometry" && (
                  <div className="control-group">
                    <label>
                      Complexity <span>{complexity}%</span>
                    </label>

                    <input
                      type="range"
                      min="10"
                      max="100"
                      value={complexity}
                      onChange={(e) =>
                        setComplexity(Number(e.target.value))
                      }
                    />
                  </div>
                )}

                <div className="algorithm-box">
                  {mode === "fractal" ? (
                    <Aperture size={17} />
                  ) : mode === "particles" ? (
                    <Orbit size={17} />
                  ) : (
                    <Shapes size={17} />
                  )}

                  <div>
                    <strong>Active algorithm</strong>
                    <span>{modeName[mode]}</span>
                  </div>
                </div>

                {/* ACTION BUTTONS */}
                <div className="control-buttons">
                  <button
                    className="generate-button"
                    onClick={generateArtwork}
                  >
                    <Sparkles size={17} />
                    Generate artwork
                  </button>

                  <button className="random-button" onClick={randomize}>
                    <Shuffle size={17} />
                    Randomize
                  </button>

                  <button className="export-button" onClick={exportArtwork}>
                    <Download size={17} />
                    Export artwork
                  </button>

                  <button className="export-button" onClick={saveArtwork}>
                    <Plus size={17} />
                    Save to gallery
                  </button>

                  <button
                    className="export-button"
                    onClick={() => setActiveTab("Gallery")}
                  >
                    <Image size={17} />
                    View gallery ({savedArtworks.length})
                  </button>
                </div>
              </aside>
            </div>
          </section>
        )}

        <footer className="app-footer">
          <span>PIXELFORGE © 2026</span>
          <span>BUILT WITH MATHEMATICS & IMAGINATION</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
