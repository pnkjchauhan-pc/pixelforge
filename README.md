# PIXELFORGE — Generative Art Studio

**Create images using mathematics.**

PIXELFORGE is an interactive mathematical generative art studio that transforms equations, algorithms, and mathematical patterns into digital artwork.

Built using React, TypeScript, HTML Canvas, and mathjs, PIXELFORGE allows users to explore mathematical concepts creatively by generating, customising, and saving unique digital compositions.

---

## Application Screenshots

### Welcome Screen

![Custom Equation](<public/screenshots/01 welcome.png>)

![Famous Equations](<public/screenshots/02 welcome.png>)

### Fractal Studio

![Fractal Studio](<public/screenshots/03 Fractal.png>)

### Particle Universe

![Particle Universe](<public/screenshots/04 particle.png>)

### Geometry Lab

![Geometry Lab](<public/screenshots/05 geometery.png>)

### Equation Studio

![Equation Studio](<public/screenshots/06 equation.png>)

---

## Features

### 1. Equation Studio
- Explore famous mathematical equations.
- Enter custom mathematical expressions.
- Generate artwork from mathematical functions.
- Support for function, parametric, polar, and fractal rendering.

### 2. Fractal Studio
- Generate Mandelbrot fractal artwork.
- Explore complex mathematical patterns.
- Adjust fractal complexity and visual parameters.
- Experiment with different colour palettes.

### 3. Particle Universe
- Generate dynamic particle-based compositions.
- Explore mathematical flow-field behaviour.
- Adjust particle density.
- Create unique visual patterns.

### 4. Geometry Lab
- Generate mathematical geometric patterns.
- Explore spirals, Fibonacci patterns, symmetry, and waves.
- Experiment with complexity and colour combinations.

### 5. Creative Tools
- Custom gradient editor.
- Multiple predefined colour palettes.
- Canvas zoom controls.
- Fullscreen canvas.
- Randomise artwork parameters.
- Save creations to a personal gallery.
- Export artwork as images.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| React | User interface development |
| TypeScript | Type-safe application logic |
| Vite | Development server and build tooling |
| HTML Canvas | Mathematical artwork rendering |
| mathjs | Mathematical expression parsing and evaluation |
| Lucide React | Interface icons |
| CSS3 | Styling and responsive design |
| LocalStorage | Local artwork gallery persistence |

---

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/pnkjchauhan-pc/pixelforge.git
```

**2. Navigate to the project directory**

```bash
cd pixelforge
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

### Production Build

To generate an optimised production build:

```bash
npm run build
```

---

## Project Structure

```text
pixelforge/
│
├── public/
│   └── screenshots/
│       ├── 01 welcome.png
│       ├── 02 welcome.png
│       ├── 03 Fractal.png
│       ├── 04 particle.png
│       ├── 05 geometery.png
│       └── 06 equation.png
│
├── src/
│   ├── assets/
│   ├── App.tsx
│   ├── App.css
│   ├── CanvasTools.tsx
│   ├── CanvasTools.css
│   ├── EquationCanvas.tsx
│   ├── EquationStudio.tsx
│   ├── EquationStudio.css
│   ├── FractalCanvas.tsx
│   ├── ParticleCanvas.tsx
│   ├── GeometryCanvas.tsx
│   ├── GradientEditor.tsx
│   ├── GradientEditor.css
│   ├── WelcomeScreen.tsx
│   ├── WelcomeScreen.css
│   ├── index.css
│   └── main.tsx
│
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

---

## Mathematical Concepts

PIXELFORGE explores mathematical concepts through visual computation, including:

- Complex numbers and iterative fractal generation.
- Trigonometric functions.
- Parametric equations.
- Polar coordinates.
- Geometric transformations.
- Mathematical flow fields.
- Iterative mathematical algorithms.

---

## Future Improvements

- Additional fractal algorithms.
- Advanced mathematical rendering.
- High-resolution artwork export.
- Expanded gallery capabilities.
- Rendering performance optimisation.
- Additional mathematical visualisation techniques.

---

## Author

**Pankaj Chauhan**

GitHub: [@pnkjchauhan-pc](https://github.com/pnkjchauhan-pc)

---

## Repository

[PIXELFORGE — GitHub Repository](https://github.com/pnkjchauhan-pc/pixelforge)

---

## License

This project is currently developed as a personal portfolio project. No open-source licence has been assigned yet.