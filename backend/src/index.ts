import express from 'express';
import type { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.send('QPL Workshop Backend is running!');
});

app.get('/api/data', (req: Request, res: Response) => {
  res.json({
    message: 'Hello from the backend!',
    timestamp: new Date().toISOString(),
    items: ['Item 1', 'Item 2', 'Item 3']
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
