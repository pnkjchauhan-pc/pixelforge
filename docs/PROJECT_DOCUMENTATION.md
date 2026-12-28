# PIXELFORGE
## Technical Project Documentation

**Project Title:** PIXELFORGE — Mathematical Generative Art Studio  
**Developer:** Pankaj Chauhan  
**Project Type:** Frontend Web Application  
**Primary Technologies:** React, TypeScript, Vite, HTML Canvas and mathjs

---

# 1. Introduction

PIXELFORGE is an interactive mathematical generative art studio designed to transform mathematical equations, algorithms and geometric patterns into digital artwork.

The application combines mathematical computation with creative visualisation. Users can explore predefined mathematical equations, enter their own expressions, generate fractal patterns, experiment with particle systems and create geometric compositions.

The main objective is to demonstrate how mathematical principles can be applied to computer graphics through an interactive web application.

# 2. Project Objectives

The primary objectives are:

1. Develop an interactive platform for mathematical generative art.
2. Convert mathematical equations into visual representations.
3. Implement algorithm-based fractal and geometric artwork generation.
4. Create a particle system influenced by mathematical flow fields.
5. Provide controls for customising colours, complexity and visual parameters.
6. Allow users to save and export their artwork.
7. Build a responsive and visually engaging user interface.

# 3. Technology Stack

| Technology | Application |
|---|---|
| React | Component-based user interface |
| TypeScript | Type-safe application development |
| Vite | Development server and production build |
| HTML Canvas | Drawing and rendering artwork |
| mathjs | Parsing and evaluating mathematical expressions |
| CSS3 | Interface styling and layouts |
| Lucide React | Interface iconography |
| LocalStorage | Persistent local artwork gallery |

# 4. System Architecture

PIXELFORGE follows a component-based frontend architecture.

The application is divided into three major layers:

### 4.1 Presentation Layer

Responsible for the user interface and user interaction.

Components include:
- WelcomeScreen
- EquationStudio
- CanvasTools
- GradientEditor
- Main application dashboard

### 4.2 Mathematical and Rendering Layer

Responsible for mathematical calculations and visual generation.

Components include:
- EquationCanvas
- FractalCanvas
- ParticleCanvas
- GeometryCanvas

### 4.3 Data and State Layer

Responsible for application state and local persistence.

Responsibilities include:
- Managing selected artwork modes.
- Managing equation inputs and rendering options.
- Managing colour palettes and custom gradients.
- Managing gallery entries.
- Saving and retrieving gallery data through browser LocalStorage.

# 5. Application Modules

## 5.1 Welcome Screen

The Welcome Screen is the initial interface of PIXELFORGE.

It provides two creation pathways:

- Create artwork using a custom mathematical equation.
- Explore famous mathematical equations.

This allows users to choose their preferred creative workflow before entering the Equation Studio.

## 5.2 Equation Studio

Equation Studio allows users to generate artwork from mathematical expressions.

It supports four rendering categories:

**Function Rendering**

Plots a mathematical function using the relationship:

y = f(x)

**Parametric Rendering**

Uses two equations to define coordinates:

x = f(t)

y = g(t)

**Polar Rendering**

Uses an angle and radial distance:

r = f(θ)

**Fractal Rendering**

Generates fractal imagery using iterative mathematical calculations.

The module includes predefined equation options and custom equation input.

The mathjs library is used to parse and evaluate supported mathematical expressions.

## 5.3 Fractal Studio

Fractal Studio generates visual patterns using iterative complex-number calculations.

The current implementation uses the Mandelbrot set.

Its fundamental equation is:

z(n+1) = z(n)² + c

Where:

- z represents a complex number.
- c represents a complex parameter.
- Each iteration updates the value of z.

The application evaluates the iteration behaviour of points in the complex plane and uses the resulting values to generate colours.

Users can experiment with complexity, scale and colour palettes.

## 5.4 Particle Universe

Particle Universe creates dynamic visual compositions using a particle-based system.

Particles move according to a mathematical flow field.

The current flow-field direction is influenced by trigonometric functions of particle position and time.

A simplified representation of the implementation is:

θ = 3 sin(0.009x + 0.01s) cos(0.009y) + 2 sin(0.003(x + y))

Where:

- x and y represent particle coordinates.
- s represents the animation time parameter.
- θ determines the direction of particle movement.

The velocity is updated using trigonometric functions:

vx = 0.12 cos(θ)

vy = 0.12 sin(θ)

The particle system also applies damping to its movement.

This creates flowing and evolving visual patterns.

## 5.5 Geometry Lab

Geometry Lab generates mathematical geometric compositions.

Available patterns include:

- Spiral
- Fibonacci
- Symmetry
- Wave

The module uses geometric and mathematical relationships to construct visual patterns.

Users can modify complexity, colour palette and randomisation settings.

# 6. Creative Tools

PIXELFORGE includes additional tools for artwork customisation.

### 6.1 Gradient Editor

Allows users to create custom colour gradients.

Features include:
- Adding colour stops.
- Editing individual colours.
- Removing colour stops.
- Resetting the gradient.
- Previewing the resulting gradient.

### 6.2 Canvas Controls

Provides controls for:
- Zooming in and out.
- Resetting zoom.
- Changing canvas background.
- Viewing artwork in fullscreen mode.

### 6.3 Artwork Gallery

The gallery allows users to save and manage their generated compositions.

Gallery data is stored locally using browser LocalStorage.

This allows saved artwork entries to remain available across page reloads in the same browser.

### 6.4 Artwork Export

Users can export supported canvas artwork as image files.

# 7. Data Flow

The general application workflow is:

1. User opens PIXELFORGE.
2. User selects an artwork creation mode.
3. User selects or enters mathematical parameters.
4. The application processes the selected parameters.
5. The rendering component performs the mathematical calculations.
6. HTML Canvas displays the generated artwork.
7. User customises the artwork using available controls.
8. User saves or exports the final composition.

# 8. Project Directory Structure

```text
pixelforge/
│
├── docs/
│   └── PROJECT_DOCUMENTATION.md
│
├── public/
│   └── screenshots/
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

# 9. Installation and Execution

### Requirements

- Node.js
- npm
- Git

### Clone the repository

```bash
git clone https://github.com/pnkjchauhan-pc/pixelforge.git
```

### Navigate to the project

```bash
cd pixelforge
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

### Build the application

```bash
npm run build
```

# 10. Testing and Validation

The following areas should be tested before release:

| Test Area | Expected Behaviour |
|---|---|
| Welcome Screen | Both creation choices open the correct workflow |
| Equation Studio | Valid expressions generate artwork |
| Custom Equations | Supported custom expressions are evaluated |
| Fractal Studio | Mandelbrot patterns render correctly |
| Particle Universe | Particles animate across the canvas |
| Geometry Lab | Selected geometric patterns render |
| Gradient Editor | Colour stops can be edited |
| Gallery | Saved artwork remains after page reload |
| Canvas Controls | Zoom and fullscreen controls work |
| Export | Supported artwork can be downloaded |

# 11. Limitations

The current application has several limitations:

- Gallery persistence is browser-local rather than cloud-based.
- The application does not currently provide user accounts.
- Rendering performance depends on the user's browser and hardware.
- Available mathematical rendering types are limited to the implemented algorithms.
- Cross-device gallery synchronisation is not currently available.

# 12. Future Scope

Potential improvements include:

1. Implement additional fractal algorithms such as Julia sets.
2. Introduce WebGL-based rendering for more complex artwork.
3. Add high-resolution image export.
4. Develop cloud-based gallery storage.
5. Introduce user accounts and artwork sharing.
6. Add more mathematical equations and visualisation modes.
7. Improve rendering performance for high-complexity patterns.
8. Introduce animated artwork export.

# 13. Conclusion

PIXELFORGE demonstrates the practical application of mathematics, programming and computer graphics in an interactive web environment.

By combining React, TypeScript, mathematical expression evaluation and HTML Canvas rendering, the project provides a platform for exploring equations and algorithms through generative artwork.

The project also demonstrates component-based frontend architecture, interactive state management, algorithmic visualisation and browser-based data persistence.

---

# 14. Project Repository

**GitHub Repository:**

https://github.com/pnkjchauhan-pc/pixelforge

**Developer:** Pankaj Chauhan