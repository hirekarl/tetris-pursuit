import { describe, it, expect } from 'vitest';
import { createMatrix, collide, rotate } from '../board.js';

describe('Tetris Logic', () => {
  it('should create a matrix of correct dimensions', () => {
    const matrix = createMatrix(10, 20);
    expect(matrix.length).toBe(20);
    expect(matrix[0].length).toBe(10);
    expect(matrix[0][0]).toBe(0);
  });

  it('should detect collisions with wall', () => {
    const arena = createMatrix(10, 20);
    const player = {
      matrix: [[1, 1], [1, 1]],
      pos: { x: -1, y: 0 }
    };
    expect(collide(arena, player)).toBe(true);
  });

  it('should detect collisions with floor', () => {
    const arena = createMatrix(10, 20);
    const player = {
      matrix: [[1, 1], [1, 1]],
      pos: { x: 0, y: 19 }
    };
    expect(collide(arena, player)).toBe(true);
  });

  it('should rotate matrix correctly', () => {
    const matrix = [
      [1, 0],
      [1, 1]
    ];
    rotate(matrix, 1);
    expect(matrix).toEqual([
      [1, 1],
      [1, 0]
    ]);
  });
});
