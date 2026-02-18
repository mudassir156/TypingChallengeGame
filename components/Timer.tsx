'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';

interface TimerProps {
  duration: number;
  isRunning: boolean;
  onTimeUp: () => void;
  gameKey: number;
}

export function Timer({ duration, isRunning, onTimeUp, gameKey }: TimerProps) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const onTimeUpRef = useRef(onTimeUp);

  useEffect(() => { onTimeUpRef.current = onTimeUp; }, [onTimeUp]);
  useEffect(() => { setTimeLeft(duration); }, [gameKey, duration]);

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        const next = prev - 1;
        if (next <= 0) { clearInterval(interval); setTimeout(() => onTimeUpRef.current(), 0); return 0; }
        return next;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning]);

  const percentage = (timeLeft / duration) * 100;
  const isLow = timeLeft <= 10;
  const isCritical = timeLeft <= 5;

  const circumference = 2 * Math.PI * 54;
  const strokeDashoffset = circumference * (1 - percentage / 100);

  // Color transitions: cyan → yellow → red
  const ringColor = isCritical ? '#ff3366' : isLow ? '#ffd700' : '#00d4ff';
  const glowColor = isCritical
    ? 'rgba(255,51,102,0.8)'
    : isLow
    ? 'rgba(255,215,0,0.6)'
    : 'rgba(0,212,255,0.6)';

  return (
    <motion.div
      className="flex flex-col items-center gap-3"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, type: 'spring' }}
    >
      {/* Ring */}
      <div className="relative w-36 h-36">
        {/* Outer glow ring */}
        <motion.div
          className="absolute inset-0 rounded-full pointer-events-none"
          animate={isRunning ? {
            boxShadow: [
              `0 0 15px ${glowColor}, 0 0 30px ${glowColor.replace('0.8','0.2')}`,
              `0 0 25px ${glowColor}, 0 0 50px ${glowColor.replace('0.8','0.3')}`,
              `0 0 15px ${glowColor}, 0 0 30px ${glowColor.replace('0.8','0.2')}`,
            ],
          } : {}}
          transition={{ duration: isCritical ? 0.5 : 2, repeat: Infinity }}
        />

        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
          {/* Track */}
          <circle cx="60" cy="60" r="54" fill="none"
            stroke="rgba(255,255,255,0.04)" strokeWidth="4" />

          {/* Tick marks */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x1 = 60 + 50 * Math.cos(angle);
            const y1 = 60 + 50 * Math.sin(angle);
            const x2 = 60 + 54 * Math.cos(angle);
            const y2 = 60 + 54 * Math.sin(angle);
            return (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                stroke="rgba(0,212,255,0.15)" strokeWidth="1" />
            );
          })}

          {/* Progress arc */}
          <motion.circle
            cx="60" cy="60" r="54"
            fill="none"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            stroke={ringColor}
            initial={false}
            animate={{ stroke: ringColor }}
            transition={{ duration: 0.5 }}
            style={{ filter: `drop-shadow(0 0 6px ${ringColor})` }}
          />

          {/* Inner thin accent ring */}
          <circle cx="60" cy="60" r="46" fill="none"
            stroke="rgba(0,212,255,0.06)" strokeWidth="1" />
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            animate={isCritical ? { scale: [1, 1.08, 1] } : {}}
            transition={{ duration: 0.4, repeat: Infinity }}
          >
            <span
              className="font-bold leading-none tabular-nums"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: timeLeft >= 10 ? '2.8rem' : '3.2rem',
                color: ringColor,
                textShadow: `0 0 20px ${glowColor}, 0 0 40px ${glowColor.replace('0.8','0.3')}`,
                transition: 'color 0.5s, text-shadow 0.5s',
              }}
            >
              {Math.max(0, timeLeft)}
            </span>
          </motion.div>
          <span className="text-xs tracking-widest mt-1 uppercase"
            style={{ fontFamily: 'var(--font-mono)', color: 'rgba(107,114,128,0.6)' }}>
            sec
          </span>
        </div>
      </div>

      {/* Status label */}
      <div className="text-center h-8 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {isCritical ? (
            <motion.span key="critical"
              initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
              className="text-xs tracking-widest uppercase font-bold"
              style={{ fontFamily: 'var(--font-mono)', color: '#ff3366', textShadow: '0 0 10px rgba(255,51,102,0.8)' }}>
              ⚠ critical
            </motion.span>
          ) : isLow ? (
            <motion.span key="low"
              initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
              className="text-xs tracking-widest uppercase"
              style={{ fontFamily: 'var(--font-mono)', color: '#ffd700' }}>
              hurry up
            </motion.span>
          ) : (
            <motion.span key="normal"
              initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
              className="text-xs tracking-widest uppercase"
              style={{ fontFamily: 'var(--font-mono)', color: 'rgba(0,212,255,0.4)' }}>
              time remaining
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}