// src/tetrominoes.js

// Colors for each Tetromino
export const COLORS = [
    null,
    '#00f0f0', // I - Cyan
    '#f0f000', // O - Yellow
    '#a000f0', // T - Purple
    '#00f000', // S - Green
    '#f00000', // Z - Red
    '#0000f0', // J - Blue
    '#f0a000', // L - Orange
];

// Shapes for each Tetromino
export const SHAPES = [
    null,
    [[0, 1, 0, 0], [0, 1, 0, 0], [0, 1, 0, 0], [0, 1, 0, 0]], // I
    [[2, 2], [2, 2]], // O
    [[0, 3, 0], [3, 3, 3], [0, 0, 0]], // T
    [[0, 4, 4], [4, 4, 0], [0, 0, 0]], // S
    [[5, 5, 0], [0, 5, 5], [0, 0, 0]], // Z
    [[6, 0, 0], [6, 6, 6], [0, 0, 0]], // J
    [[0, 0, 7], [7, 7, 7], [0, 0, 0]], // L
];
