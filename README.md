# Tetris (QPL Workshop @ LIC)

A fully playable, single-file Tetris game built for the Pursuit workshop at Queens Public Library (LIC) on May 9, 2026.

## 🚀 Overview

This project has been upgraded with a professional development environment. While the source code is modular for better testability and maintenance, the build process still generates a standalone, dependency-free `index.html` file.

## 🏁 Development Workflow

### Prerequisites
- [Node.js](https://nodejs.org/) (v20+)
- `npm`

### Setup
```bash
npm install
```

### Commands
- **`npm run dev`**: Starts a local development server with hot-module replacement.
- **`npm run build`**: Compiles the modular source code into a single, portable `dist/index.html` file.
- **`npm run test`**: Runs the automated unit test suite using Vitest.
- **`npm run format`**: Automatically formats the code using Prettier.

## 🎮 How to Play
1.  **Build the game:** Run `npm run build`.
2.  **Open the game:** Double-click the `dist/index.html` file.
3.  **Controls:** Arrow keys (Left, Right, Down for movement; Up for rotation).

---
*Created for Pursuit | Queens Public Library, LIC Branch | 2026-05-09*
