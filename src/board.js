/**
 * @fileoverview Core board logic, collision detection, and matrix manipulation.
 * @module src/board
 */

/**
 * Creates an empty matrix filled with zeros.
 * @param {number} w Width of the matrix (columns).
 * @param {number} h Height of the matrix (rows).
 * @returns {Array<Array<number>>} The initialized matrix.
 */
export function createMatrix(w, h) {
    const matrix = [];
    while (h--) {
        matrix.push(new Array(w).fill(0));
    }
    return matrix;
}

/**
 * Checks if a player's piece collides with the arena boundaries or existing blocks.
 * @param {Array<Array<number>>} arena The game board matrix.
 * @param {Object} player The player object containing piece matrix and position.
 * @param {Array<Array<number>>} player.matrix The matrix of the current piece.
 * @param {Object} player.pos The current position of the piece.
 * @param {number} player.pos.x The x-coordinate.
 * @param {number} player.pos.y The y-coordinate.
 * @returns {boolean} True if a collision occurs, false otherwise.
 */
export function collide(arena, player) {
    const [m, o] = [player.matrix, player.pos];
    for (let y = 0; y < m.length; ++y) {
        for (let x = 0; x < m[y].length; ++x) {
            if (m[y][x] !== 0 &&
               (arena[y + o.y] && arena[y + o.y][x + o.x]) !== 0) {
                return true;
            }
        }
    }
    return false;
}

/**
 * Merges the player's piece into the arena matrix.
 * @param {Array<Array<number>>} arena The game board matrix.
 * @param {Object} player The player object containing piece matrix and position.
 * @param {Array<Array<number>>} player.matrix The matrix of the current piece.
 * @param {Object} player.pos The current position of the piece.
 * @param {number} player.pos.x The x-coordinate.
 * @param {number} player.pos.y The y-coordinate.
 */
export function merge(arena, player) {
    player.matrix.forEach((row, y) => {
        row.forEach((value, x) => {
            if (value !== 0) {
                arena[y + player.pos.y][x + player.pos.x] = value;
            }
        });
    });
}

/**
 * Identifies and clears full lines from the arena, shifting remaining lines down.
 * @param {Array<Array<number>>} arena The game board matrix.
 * @param {Object} player Reserved for future use/scoring integration.
 * @returns {number} The score gained from cleared lines.
 */
export function arenaSweep(arena, player) {
    let rowCount = 1;
    let score = 0;
    outer: for (let y = arena.length - 1; y > 0; --y) {
        for (let x = 0; x < arena[y].length; ++x) {
            if (arena[y][x] === 0) {
                continue outer;
            }
        }
        const row = arena.splice(y, 1)[0].fill(0);
        arena.unshift(row);
        ++y;

        score += rowCount * 10;
        rowCount *= 2;
    }
    return score;
}

/**
 * Rotates a matrix in the specified direction.
 * @param {Array<Array<number>>} matrix The matrix to rotate.
 * @param {number} dir Rotation direction: positive for clockwise, negative for anti-clockwise.
 */
export function rotate(matrix, dir) {
    for (let y = 0; y < matrix.length; ++y) {
        for (let x = 0; x < y; ++x) {
            [
                matrix[x][y],
                matrix[y][x],
            ] = [
                matrix[y][x],
                matrix[x][y],
            ];
        }
    }
    if (dir > 0) {
        matrix.forEach(row => row.reverse());
    } else {
        matrix.reverse();
    }
}
