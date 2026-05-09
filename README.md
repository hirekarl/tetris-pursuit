# 🎮 Tetris (QPL Workshop @ LIC)

A professional-grade, fully playable Tetris game built for the Pursuit workshop at Queens Public Library (LIC) on May 9, 2026.

## 🚀 Overview

This project serves as a comprehensive example of modern web development workflows. While the final output is a simple, standalone `index.html` file that runs in any browser, the development process utilizes industry-standard tools like **Vite**, **Vitest**, **Playwright**, and **JSDoc**.

### Key Features
- **Modular Architecture:** Logic is separated into testable modules.
- **100% Test Coverage:** Core game mechanics are fully verified with automated unit tests.
- **E2E Testing:** Verified functionality in a real browser using Playwright.
- **Single-File Distribution:** Builds into a single, dependency-free file for easy sharing.
- **Classic Gameplay:** Includes all 7 standard Tetrominoes, rotation, line clearing, and scoring.

## 🛠️ Tech Stack

- **Frontend:** HTML5 Canvas, Vanilla JavaScript (ES6+)
- **Build Tool:** [Vite](https://vitejs.dev/) with `vite-plugin-singlefile`
- **Unit Testing:** [Vitest](https://vitest.dev/) (100% Coverage)
- **E2E Testing:** [Playwright](https://playwright.dev/)
- **Documentation:** [JSDoc](https://jsdoc.app/)
- **Formatting:** [Prettier](https://prettier.io/)

## 🏁 Development Workflow

### Prerequisites
- [Node.js](https://nodejs.org/) (v20 or higher)
- `npm`

### Setup
```bash
# Install development dependencies
npm install
```

### Essential Commands
- **`npm run dev`**: Start the development server with Hot Module Replacement (HMR).
- **`npm run build`**: Compile and inline everything into `dist/index.html`.
- **`npm run test`**: Run the unit test suite.
- **`npm run test:coverage`**: Run unit tests and generate a coverage report.
- **`npm run test:e2e`**: Run End-to-End tests against the production build.
- **`npm run format`**: Format the codebase using Prettier.

## 🧪 Testing Strategy

The project employs a multi-layered testing strategy to ensure robustness:
1.  **Unit Tests (`src/tests/`)**: High-frequency tests that verify individual functions in `board.js` (collisions, rotations, line clearing).
2.  **E2E Tests (`e2e/`)**: High-confidence tests that verify the final built file (`dist/index.html`) correctly renders and initializes in a real browser.

## 🕹️ How to Play

### Running the Production Build
1.  **Build:** Run `npm run build`.
2.  **Open:** Locate `dist/index.html` and double-click it to open in your browser.

### Controls
- **Left Arrow:** Move Piece Left
- **Right Arrow:** Move Piece Right
- **Down Arrow:** Soft Drop (Move down faster)
- **Up Arrow:** Rotate Piece (Clockwise)
- **Restart:** Click "Play Again" on the Game Over screen.

## 📂 Project Structure

```text
qpl_event_20260509/
├── src/                # Modular source code
│   ├── board.js        # Core mechanics & logic
│   ├── main.js         # Entry point, rendering & inputs
│   ├── tetrominoes.js  # Shape and color definitions
│   └── tests/          # Unit tests (Vitest)
├── e2e/                # End-to-End tests (Playwright)
├── dist/               # Final single-file output (after build)
├── index.html          # Vite entry template
├── vite.config.js      # Build & Test configuration
└── package.json        # Dependencies and scripts
```

---
*Created for Pursuit | Queens Public Library, LIC Branch | 2026-05-09*
