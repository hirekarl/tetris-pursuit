/**
 * @fileoverview Main entry point for the Tetris game.
 * Handles rendering, game loop, and user input.
 * @module src/main
 */
import './style.css';
import { COLORS, SHAPES } from './tetrominoes.js';
import { createMatrix, collide, merge, arenaSweep, rotate } from './board.js';

/** @type {HTMLCanvasElement} */
const canvas = document.getElementById('tetris');
/** @type {CanvasRenderingContext2D} */
const context = canvas.getContext('2d');
/** @type {HTMLElement} */
const scoreElement = document.getElementById('score');
/** @type {HTMLElement} */
const gameOverElement = document.getElementById('game-over');
/** @type {HTMLElement} */
const finalScoreElement = document.getElementById('final-score');

const ROWS = 20;
const COLS = 10;
const BLOCK_SIZE = 30;

context.scale(BLOCK_SIZE, BLOCK_SIZE);

let dropCounter = 0;
let dropInterval = 1000;
let lastTime = 0;
let isGameOver = false;

/** @type {Array<Array<number>>} */
const arena = createMatrix(COLS, ROWS);

/**
 * Player state object.
 * @type {{pos: {x: number, y: number}, matrix: Array<Array<number>>|null, score: number}}
 */
const player = {
    pos: {x: 0, y: 0},
    matrix: null,
    score: 0,
};

/**
 * Handles the downward movement of the player's piece.
 * Triggers merging and score updates on collision.
 */
function playerDrop() {
    player.pos.y++;
    if (collide(arena, player)) {
        player.pos.y--;
        merge(arena, player);
        playerReset();
        player.score += arenaSweep(arena, player);
        updateScore();
    }
    dropCounter = 0;
}

/**
 * Moves the player's piece horizontally.
 * @param {number} dir Direction: -1 for left, 1 for right.
 */
function playerMove(dir) {
    player.pos.x += dir;
    if (collide(arena, player)) {
        player.pos.x -= dir;
    }
}

/**
 * Resets the player's piece to the top of the board.
 * Triggers game over if the new piece immediately collides.
 */
function playerReset() {
    const pieces = 'ILJOTSZ';
    player.matrix = SHAPES[pieces.indexOf(pieces[Math.floor(Math.random() * pieces.length)]) + 1];
    player.pos.y = 0;
    player.pos.x = (arena[0].length / 2 | 0) -
                   (player.matrix[0].length / 2 | 0);
    
    if (collide(arena, player)) {
        isGameOver = true;
        finalScoreElement.innerText = player.score;
        gameOverElement.style.display = 'flex';
    }
}

/**
 * Rotates the player's piece and handles wall kicks.
 * @param {number} dir Rotation direction.
 */
function playerRotate(dir) {
    const pos = player.pos.x;
    let offset = 1;
    rotate(player.matrix, dir);
    while (collide(arena, player)) {
        player.pos.x += offset;
        offset = -(offset + (offset > 0 ? 1 : -1));
        if (offset > player.matrix[0].length) {
            rotate(player.matrix, -dir);
            player.pos.x = pos;
            return;
        }
    }
}

/**
 * Main draw function to render the game state to the canvas.
 */
function draw() {
    // Draw background
    context.fillStyle = '#2c3e50';
    context.fillRect(0, 0, canvas.width, canvas.height);

    drawMatrix(arena, {x: 0, y: 0});
    drawMatrix(player.matrix, player.pos);
}

/**
 * Renders a matrix at a specific offset.
 * @param {Array<Array<number>>} matrix The matrix to draw.
 * @param {Object} offset The {x, y} coordinate offset.
 */
function drawMatrix(matrix, offset) {
    matrix.forEach((row, y) => {
        row.forEach((value, x) => {
            if (value !== 0) {
                context.fillStyle = COLORS[value];
                context.fillRect(x + offset.x, y + offset.y, 1, 1);
                context.strokeStyle = 'rgba(0,0,0,0.1)';
                context.lineWidth = 0.05;
                context.strokeRect(x + offset.x, y + offset.y, 1, 1);
            }
        });
    });
}

/**
 * Updates the score display in the UI.
 */
function updateScore() {
    scoreElement.innerText = player.score;
}

/**
 * The main game loop.
 * @param {number} [time=0] Current time timestamp.
 */
function update(time = 0) {
    if (isGameOver) return;

    const deltaTime = time - lastTime;
    lastTime = time;

    dropCounter += deltaTime;
    if (dropCounter > dropInterval) {
        playerDrop();
    }

    draw();
    requestAnimationFrame(update);
}

/**
 * Resets the entire game state.
 * Exposed to the window object for HTML access.
 */
export function resetGame() {
    arena.forEach(row => row.fill(0));
    player.score = 0;
    isGameOver = false;
    gameOverElement.style.display = 'none';
    playerReset();
    updateScore();
    update();
}

window.resetGame = resetGame;

document.addEventListener('keydown', event => {
    if (isGameOver) return;

    if (event.keyCode === 37) { // Left
        playerMove(-1);
    } else if (event.keyCode === 39) { // Right
        playerMove(1);
    } else if (event.keyCode === 40) { // Down
        playerDrop();
    } else if (event.keyCode === 38) { // Up
        playerRotate(1);
    }
});

playerReset();
updateScore();
update();
