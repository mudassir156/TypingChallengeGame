'use client';

import { motion, useSpring, useTransform, animate } from 'framer-motion';
import { useEffect, useRef } from 'react';

interface ScoreProps {
  wordsTyped: number;
  correctWords: number;
  wpm: number;
  isGameActive: boolean;
}

function AnimatedNumber({ value, color }: { value: number; color: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prevValue = useRef(value);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const from = prevValue.current;
    prevValue.current = value;

    const controls = animate(from, value, {
      duration: 0.4,
      ease: 'easeOut',
      onUpdate(v) {
        node.textContent = Math.round(v).toString();
      },
    });
    return () => controls.stop();
  }, [value]);

  return (
    <span ref={ref} style={{ color }}>
      {value}
    </span>
  );
}

interface StatCardProps {
  label: string;
  value: number;
  unit?: string;
  color: string;
  glowColor: string;
  index: number;
  icon: string;
}

function StatCard({ label, value, unit, color, glowColor, index, icon }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.08, type: 'spring', stiffness: 150 }}
      className="relative rounded-lg p-4 overflow-hidden"
      style={{
        background: 'rgba(13,17,23,0.9)',
        border: `1px solid ${glowColor}30`,
      }}
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }} />

      {/* Corner marks */}
      <div className="absolute top-0 left-0 w-2 h-2"
        style={{ borderTop: `1px solid ${color}`, borderLeft: `1px solid ${color}` }} />
      <div className="absolute bottom-0 right-0 w-2 h-2"
        style={{ borderBottom: `1px solid ${color}`, borderRight: `1px solid ${color}` }} />

      {/* Background glow blob */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: `radial-gradient(circle at 50% 100%, ${glowColor}08, transparent 70%)` }} />

      {/* Label */}
      <div className="flex items-center gap-1.5 mb-2">
        <span className="text-sm">{icon}</span>
        <span
          className="text-xs tracking-widest uppercase"
          style={{ color: `${color}80`, fontFamily: 'var(--font-mono)' }}
        >
          {label}
        </span>
      </div>

      {/* Value */}
      <div
        className="text-3xl md:text-4xl font-bold leading-none"
        style={{ fontFamily: 'var(--font-display)', textShadow: `0 0 20px ${glowColor}` }}
      >
        <AnimatedNumber value={value} color={color} />
        {unit && (
          <span className="text-lg ml-1" style={{ color: `${color}60`, fontFamily: 'var(--font-mono)' }}>
            {unit}
          </span>
        )}
      </div>
    </motion.div>
  );
}

export function Score({ wordsTyped, correctWords, wpm, isGameActive }: ScoreProps) {
  const accuracy = wordsTyped > 0 ? Math.round((correctWords / wordsTyped) * 100) : 100;
  const mistakes = wordsTyped - correctWords;

  const accuracyColor = accuracy >= 90 ? '#00ff88' : accuracy >= 70 ? '#ffd700' : '#ff3366';

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard
          label="wpm"
          value={wpm}
          color="#00d4ff"
          glowColor="#00d4ff"
          index={0}
          icon="⚡"
        />
        <StatCard
          label="accuracy"
          value={accuracy}
          unit="%"
          color={accuracyColor}
          glowColor={accuracyColor}
          index={1}
          icon="🎯"
        />
        <StatCard
          label="correct"
          value={correctWords}
          color="#00ff88"
          glowColor="#00ff88"
          index={2}
          icon="✓"
        />
        <StatCard
          label="mistakes"
          value={mistakes}
          color={mistakes > 0 ? '#ff3366' : '#6b7280'}
          glowColor={mistakes > 0 ? '#ff3366' : '#6b7280'}
          index={3}
          icon="✗"
        />
      </div>
    </div>
  );
}