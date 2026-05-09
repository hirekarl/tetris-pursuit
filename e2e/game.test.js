import { test, expect } from '@playwright/test';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

test('Tetris game should load and display canvas', async ({ page }) => {
  // Path to the built index.html
  const filePath = path.resolve(__dirname, '../dist/index.html');
  const fileUrl = `file://${filePath}`;

  await page.goto(fileUrl);

  // Check title
  await expect(page).toHaveTitle(/Tetris/);

  // Check if canvas exists
  const canvas = page.locator('#tetris');
  await expect(canvas).toBeVisible();

  // Check if score is initialized to 0
  const score = page.locator('#score');
  await expect(score).toHaveText('0');
});
