
# PIXELFORGE — Generative Art Studio

A mathematical generative art studio that transforms equations, algorithms, and mathematical patterns into digital artwork.

Built with React, TypeScript, and HTML Canvas.

## Overview

PIXELFORGE is an interactive creative application where users can explore mathematical concepts through generative art. Users can select mathematical equations, experiment with visual parameters, customise colours, and create unique digital compositions.

## Features

### Equation Studio
- Explore famous mathematical equations.
- Enter custom mathematical expressions.
- Generate artwork using different equation types.
- Support for function, parametric, polar, and fractal rendering.

### Fractal Studio
- Generate Mandelbrot fractal artwork.
- Experiment with complexity and colour palettes.
- Explore mathematical patterns visually.

### Particle Universe
- Create dynamic particle-based compositions.
- Explore mathematical flow-field behaviour.
- Adjust particle density and visual settings.

### Geometry Lab
- Generate mathematical geometric patterns.
- Explore spirals, Fibonacci patterns, symmetry, and waves.
- Experiment with complexity and colour.

### Creative Tools
- Custom gradient editor.
- Multiple colour palettes.
- Canvas zoom and fullscreen controls.
- Randomise artwork parameters.
- Save creations to a personal gallery.
- Export artwork as images.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Application logic and type safety |
| Vite | Development and build tooling |
| HTML Canvas | Mathematical artwork rendering |
| mathjs | Mathematical expression parsing |
| Lucide React | Interface icons |
| CSS | Styling and responsive layout |
| LocalStorage | Local artwork gallery persistence |

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/pnkjchauhan-pc/pixelforge.git
```

Navigate into the project:

```bash
cd pixelforge
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### Production Build

To create a production build:

```bash
npm run build
```

## Project Structure

```text
pixelforge/
├── public/
├── src/
│   ├── assets/
│   ├── App.tsx
│   ├── App.css
│   ├── EquationCanvas.tsx
│   ├── EquationStudio.tsx
│   ├── FractalCanvas.tsx
│   ├── ParticleCanvas.tsx
│   ├── GeometryCanvas.tsx
│   ├── GradientEditor.tsx
│   ├── CanvasTools.tsx
│   ├── WelcomeScreen.tsx
│   ├── index.css
│   └── main.tsx
├── package.json
└── vite.config.ts
```

## Mathematical Concepts

PIXELFORGE explores mathematical ideas through visual computation, including:

- Complex numbers and iterative fractal generation.
- Trigonometric functions.
- Parametric equations.
- Polar coordinates.
- Geometric transformations.
- Mathematical flow fields.

## Future Improvements

- Additional fractal algorithms.
- More advanced mathematical rendering.
- High-resolution export options.
- Expanded artwork gallery.
- Performance optimisation.
- Additional creative controls.

## Author

**Pankaj Chauhan**

GitHub: [@pnkjchauhan-pc](https://github.com/pnkjchauhan-pc)

## License

This project is currently developed as a personal portfolio project.
