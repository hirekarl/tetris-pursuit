'use client';

import { useState, useEffect } from 'react';
import Image from "next/image";

interface BackendData {
  message: string;
  timestamp: string;
  items: string[];
}

export default function Home() {
  const [data, setData] = useState<BackendData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5001/api/data')
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching data:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black p-8">
      <main className="flex flex-col w-full max-w-3xl items-center gap-8 py-16 px-8 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={150}
          height={30}
          priority
        />
        
        <h1 className="text-4xl font-bold text-center text-zinc-900 dark:text-zinc-50">
          QPL Workshop: qpl-project
        </h1>

        <div className="w-full border-t border-zinc-200 dark:border-zinc-700 pt-8">
          <h2 className="text-2xl font-semibold mb-4 text-zinc-800 dark:text-zinc-200">
            Backend Connection Status:
          </h2>
          
          {loading ? (
            <p className="text-zinc-500 italic">Connecting to backend...</p>
          ) : data ? (
            <div className="bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg">
              <p className="text-green-600 font-medium mb-2">✅ Connected!</p>
              <p className="text-zinc-700 dark:text-zinc-300 mb-4">
                <strong>Message:</strong> {data.message}
              </p>
              <p className="text-zinc-700 dark:text-zinc-300 mb-4">
                <strong>Timestamp:</strong> {new Date(data.timestamp).toLocaleString()}
              </p>
              <ul className="list-disc list-inside text-zinc-600 dark:text-zinc-400">
                {data.items.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="bg-red-50 dark:bg-red-900/20 p-6 rounded-lg border border-red-200 dark:border-red-800">
              <p className="text-red-600 font-medium">❌ Could not connect to backend.</p>
              <p className="text-zinc-600 dark:text-zinc-400 mt-2 text-sm">
                Make sure the backend is running on http://localhost:5001
              </p>
            </div>
          )}
        </div>

        <div className="flex gap-4 mt-8">
          <a
            className="px-6 py-3 bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900 rounded-full font-medium transition-transform hover:scale-105"
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read Docs
          </a>
        </div>
      </main>
    </div>
  );
}
