/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col font-mono relative overflow-hidden">
      {/* Background neon light effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-fuchsia-600/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <header className="py-6 flex flex-col items-center justify-center relative z-10 border-b border-white/5 bg-slate-950/50 backdrop-blur-sm">
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 drop-shadow-[0_0_15px_rgba(217,70,239,0.5)]"
        >
          NEON SNAKE
        </motion.h1>
        <p className="text-cyan-400/80 mt-2 text-xs md:text-sm tracking-[0.3em] uppercase drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]">
          Cybernetic Grid Runner
        </p>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-start p-4 md:p-8 relative z-10 gap-8">
        <SnakeGame />
        <MusicPlayer />
      </main>
    </div>
  );
}
