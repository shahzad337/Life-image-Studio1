
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-purple-400 to-pink-400">
        Life Image Studio Pro
      </h1>
      <p className="mt-2 text-lg text-gray-400">Your Personal AI Product Shoot Studio</p>
    </header>
  );
};
