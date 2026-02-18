'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { RefreshCw, Home } from 'lucide-react';

interface ResultsProps {
  wpm: number;
  accuracy: number;
  wordsTyped: number;
  correctWords: number;
  mistakes: number;
  isNewHighScore: boolean;
  onRestart: () => void;
  onHome: () => void;
}

function CountUp({ to, duration = 1.2, suffix = '' }: { to: number; duration?: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = to / (duration * 60);
    const t = setInterval(() => {
      start += step;
      if (start >= to) { setVal(to); clearInterval(t); }
      else setVal(Math.floor(start));
    }, 1000 / 60);
    return () => clearInterval(t);
  }, [to, duration]);
  return <>{val}{suffix}</>;
}

export function Results({
  wpm, accuracy, wordsTyped, correctWords, mistakes,
  isNewHighScore, onRestart, onHome,
}: ResultsProps) {
  const [show, setShow] = useState(false);
  useEffect(() => { const t = setTimeout(() => setShow(true), 200); return () => clearTimeout(t); }, []);

  const accuracyColor = accuracy >= 90 ? '#00ff88' : accuracy >= 70 ? '#ffd700' : '#ff3366';

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="w-full max-w-2xl mx-auto"
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, type: 'spring', stiffness: 100 }}
        >
          <div className="relative rounded-lg overflow-hidden"
            style={{ background: 'rgba(8,11,16,0.98)', border: '1px solid rgba(0,212,255,0.2)' }}>

            <div className="absolute top-0 left-0 right-0 h-[2px]"
              style={{ background: 'linear-gradient(90deg, #00d4ff, #a855f7, #ff3366, #a855f7, #00d4ff)' }} />
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(0,212,255,0.06), transparent 60%)' }} />

            {/* Header */}
            <div className="relative text-center px-6 pt-8 pb-4">
              {isNewHighScore && (
                <motion.div
                  initial={{ scale: 0, rotate: -10 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                  className="mb-4"
                >
                  <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 2, repeat: Infinity }} className="text-4xl">👑</motion.div>
                  <motion.p
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
                    className="text-sm tracking-widest uppercase mt-1 font-bold"
                    style={{ fontFamily: 'var(--font-mono)', color: '#ffd700', textShadow: '0 0 15px rgba(255,215,0,0.8)' }}
                  >★ new high score ★</motion.p>
                </motion.div>
              )}
              <motion.h2
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
                className="text-3xl md:text-4xl font-bold tracking-wider"
                style={{ fontFamily: 'var(--font-display)', color: '#e2e8f0' }}
              >GAME OVER</motion.h2>
              <motion.div
                initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.3, duration: 0.6 }}
                className="mt-2 mx-auto h-[1px] w-48"
                style={{ background: 'linear-gradient(90deg, transparent, #00d4ff, transparent)' }}
              />
            </div>

            {/* Main stats */}
            <div className="grid grid-cols-2 gap-3 px-6 py-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 }}
                className="relative rounded-lg p-5"
                style={{ background: 'rgba(0,212,255,0.05)', border: '1px solid rgba(0,212,255,0.25)' }}
              >
                <div className="absolute top-0 left-0 right-0 h-[1px]"
                  style={{ background: 'linear-gradient(90deg, transparent, #00d4ff, transparent)' }} />
                <p className="text-xs tracking-widest uppercase mb-1" style={{ fontFamily: 'var(--font-mono)', color: 'rgba(0,212,255,0.5)' }}>words / min</p>
                <p className="text-5xl font-bold leading-none"
                  style={{ fontFamily: 'var(--font-display)', color: '#00d4ff', textShadow: '0 0 25px rgba(0,212,255,0.8)' }}>
                  <CountUp to={wpm} duration={1.0} />
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
                className="relative rounded-lg p-5"
                style={{ background: `${accuracyColor}08`, border: `1px solid ${accuracyColor}30` }}
              >
                <div className="absolute top-0 left-0 right-0 h-[1px]"
                  style={{ background: `linear-gradient(90deg, transparent, ${accuracyColor}, transparent)` }} />
                <p className="text-xs tracking-widest uppercase mb-1" style={{ fontFamily: 'var(--font-mono)', color: `${accuracyColor}60` }}>accuracy</p>
                <p className="text-5xl font-bold leading-none"
                  style={{ fontFamily: 'var(--font-display)', color: accuracyColor, textShadow: `0 0 25px ${accuracyColor}80` }}>
                  <CountUp to={accuracy} duration={0.9} suffix="%" />
                </p>
              </motion.div>
            </div>

            {/* Detail rows */}
            <div className="mx-6 rounded-lg overflow-hidden mb-5"
              style={{ border: '1px solid rgba(0,212,255,0.1)', background: 'rgba(22,27,34,0.5)' }}>
              {[
                { label: 'Total Words', value: wordsTyped, color: '#e2e8f0' },
                { label: 'Correct Words', value: correctWords, color: '#00ff88' },
                { label: 'Mistakes', value: mistakes, color: mistakes > 0 ? '#ff3366' : '#6b7280' },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.07 }}
                  className="flex items-center justify-between px-4 py-3"
                  style={{ borderBottom: i < 2 ? '1px solid rgba(0,212,255,0.06)' : 'none' }}
                >
                  <span className="text-sm" style={{ fontFamily: 'var(--font-mono)', color: 'rgba(107,114,128,0.9)' }}>{item.label}</span>
                  <span className="font-bold text-lg" style={{ fontFamily: 'var(--font-display)', color: item.color }}>{item.value}</span>
                </motion.div>
              ))}
            </div>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
              className="flex gap-3 px-6 pb-8"
            >
              <button onClick={onRestart}
                className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-lg font-bold text-sm uppercase transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                style={{ fontFamily: 'var(--font-display)', background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.4)', color: '#00d4ff', letterSpacing: '0.1em' }}
                onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 20px rgba(0,212,255,0.4)')}
                onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
              >
                <RefreshCw className="w-4 h-4" /> Try Again
              </button>
              <button onClick={onHome}
                className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-lg font-bold text-sm uppercase transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                style={{ fontFamily: 'var(--font-display)', background: 'rgba(168,85,247,0.08)', border: '1px solid rgba(168,85,247,0.3)', color: '#a855f7', letterSpacing: '0.1em' }}
                onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 20px rgba(168,85,247,0.3)')}
                onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
              >
                <Home className="w-4 h-4" /> Back to Home
              </button>
            </motion.div>

            <div className="absolute bottom-0 left-0 right-0 h-[1px]"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(168,85,247,0.4), transparent)' }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}