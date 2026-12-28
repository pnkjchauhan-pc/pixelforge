
import {
  Aperture,
  ArrowRight,
  Atom,
  Sparkles,
  Waves,
  Orbit,
  Shapes,
  MoveRight,
} from "lucide-react";

import "./WelcomeScreen.css";

interface WelcomeScreenProps {
  onChoose: (choice: "custom" | "famous") => void;
}

function WelcomeScreen({ onChoose }: WelcomeScreenProps) {
  return (
    <main className="welcome-screen">
      <div className="welcome-background-glow glow-one" />
      <div className="welcome-background-glow glow-two" />

      <header className="welcome-header">
        <div className="welcome-brand">
          <div className="welcome-brand-icon">
            <Aperture size={23} />
          </div>

          <span>PIXELFORGE</span>
        </div>

        <div className="welcome-header-tag">
          <span className="status-dot" />
          GENERATIVE ART STUDIO
        </div>
      </header>

      <section className="welcome-hero">
        <div className="welcome-pill">
          <Sparkles size={14} />
          <span>WHERE MATHEMATICS BECOMES ART</span>
        </div>

        <h1>
          Imagine it.
          <br />
          <span>Calculate it.</span>
          <br />
          Create it.
        </h1>

        <p className="welcome-description">
          Explore the beauty hidden inside mathematics.
          Transform equations, patterns and algorithms into
          extraordinary digital artwork.
        </p>
      </section>

      <section className="welcome-choice-section">
        <div className="welcome-choice-heading">
          <h2>How would you like to create?</h2>
          <p>Choose your starting point. Your creative universe awaits.</p>
        </div>

        <div className="welcome-choice-grid">
          <button
            className="welcome-choice-card custom-card"
            onClick={() => onChoose("custom")}
          >
            <div className="choice-card-top">
              <div className="choice-icon">
                <Atom size={25} />
              </div>

              <span className="choice-number">01</span>
            </div>

            <div className="choice-art custom-art">
              <div className="art-orbit orbit-a" />
              <div className="art-orbit orbit-b" />
              <div className="art-orbit orbit-c" />
              <div className="art-core" />
              <span className="art-equation">f(x) = sin(x) × cos(x)</span>
            </div>

            <div className="choice-card-content">
              <span className="choice-category">UNLIMITED CREATIVITY</span>
              <h3>Create with your equation</h3>
              <p>
                Have an equation in mind? Enter your own mathematical
                expression and turn it into something visual.
              </p>
            </div>

            <div className="choice-card-action">
              <span>Start from scratch</span>
              <ArrowRight size={18} />
            </div>
          </button>

          <button
            className="welcome-choice-card famous-card"
            onClick={() => onChoose("famous")}
          >
            <div className="choice-card-top">
              <div className="choice-icon">
                <Orbit size={25} />
              </div>

              <span className="choice-number">02</span>
            </div>

            <div className="choice-art famous-art">
              <div className="fractal-ring ring-one" />
              <div className="fractal-ring ring-two" />
              <div className="fractal-ring ring-three" />
              <div className="fractal-core" />
              <span className="art-equation">z = z² + c</span>
            </div>

            <div className="choice-card-content">
              <span className="choice-category">EXPLORE MATHEMATICS</span>
              <h3>Explore famous equations</h3>
              <p>
                Discover iconic mathematical patterns, beautiful
                curves, spirals and fascinating fractals.
              </p>
            </div>

            <div className="choice-card-action">
              <span>Explore the library</span>
              <ArrowRight size={18} />
            </div>
          </button>
        </div>
      </section>

      <section className="welcome-features">
        <div className="welcome-feature">
          <Waves size={18} />
          <span>Mathematical patterns</span>
        </div>

        <div className="welcome-feature">
          <Shapes size={18} />
          <span>Infinite possibilities</span>
        </div>

        <div className="welcome-feature">
          <Sparkles size={18} />
          <span>Original digital art</span>
        </div>
      </section>

      <footer className="welcome-footer">
        <span>PIXELFORGE © 2026</span>
        <span>BUILT WITH MATHEMATICS & IMAGINATION</span>
      </footer>
    </main>
  );
}

export default WelcomeScreen;
