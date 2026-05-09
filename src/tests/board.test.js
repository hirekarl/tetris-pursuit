import { describe, it, expect } from 'vitest';
import { createMatrix, collide, rotate, merge, arenaSweep } from '../board.js';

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

  it('should not detect collision when move is valid', () => {
    const arena = createMatrix(10, 20);
    const player = {
      matrix: [[1, 1], [1, 1]],
      pos: { x: 0, y: 0 }
    };
    expect(collide(arena, player)).toBe(false);
  });

  it('should rotate matrix correctly (clockwise)', () => {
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

  it('should rotate matrix correctly (anti-clockwise)', () => {
    const matrix = [
      [1, 0],
      [1, 1]
    ];
    rotate(matrix, -1);
    expect(matrix).toEqual([
      [0, 1],
      [1, 1]
    ]);
  });

  it('should merge player into arena with empty spots', () => {
    const arena = createMatrix(10, 20);
    const player = {
      matrix: [[1, 0], [0, 1]],
      pos: { x: 0, y: 0 }
    };
    merge(arena, player);
    expect(arena[0][0]).toBe(1);
    expect(arena[0][1]).toBe(0);
    expect(arena[1][0]).toBe(0);
    expect(arena[1][1]).toBe(1);
  });

  it('should clear full lines and return score', () => {
    const arena = createMatrix(10, 20);
    // Fill the last row
    arena[19] = new Array(10).fill(1);
    const score = arenaSweep(arena, {});
    expect(score).toBe(10);
    expect(arena[19][0]).toBe(0); // Row should be cleared (reset to empty top)
  });
});
