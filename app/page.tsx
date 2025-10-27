'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [counter, setCounter] = useState<number>(1);
  const [mounted, setMounted] = useState(false);

  // Load counter from localStorage on mount
  useEffect(() => {
    const savedCounter = localStorage.getItem('counter');
    if (savedCounter) {
      setCounter(parseInt(savedCounter, 10));
    }
    setMounted(true);
  }, []);

  // Save counter to localStorage whenever it changes
  useEffect(() => {
    if (mounted) {
      localStorage.setItem('counter', counter.toString());
    }
  }, [counter, mounted]);

  const handleIncrement = () => {
    setCounter((prev) => prev + 1);
  };

  const handleReset = () => {
    setCounter(1);
  };

  // Prevent hydration mismatch by showing loading state
  if (!mounted) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
        <div className="text-2xl text-gray-400">Loading...</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-12 max-w-md w-full">
        {/* Counter Display */}
        <div className="text-center mb-12">
          <h1 className="text-gray-600 text-2xl sm:text-3xl font-medium mb-6">
            Counter
          </h1>
          <div className="text-8xl sm:text-9xl font-bold text-indigo-600 mb-4">
            {counter}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-4">
          <button
            onClick={handleIncrement}
            className="w-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white text-3xl font-semibold py-8 px-6 rounded-2xl shadow-lg transition-all duration-150 transform active:scale-95"
          >
            Increment
          </button>
          <button
            onClick={handleReset}
            className="w-full bg-gray-500 hover:bg-gray-600 active:bg-gray-700 text-white text-3xl font-semibold py-8 px-6 rounded-2xl shadow-lg transition-all duration-150 transform active:scale-95"
          >
            Reset
          </button>
        </div>
      </div>
    </main>
  );
}

