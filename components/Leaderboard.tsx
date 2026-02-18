'use client';

import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';

export interface HighScore {
  id: string;
  wpm: number;
  accuracy: number;
  wordsTyped: number;
  timestamp: number;
}

interface LeaderboardProps {
  scores: HighScore[];
}

const RANK_CONFIG = [
  { color: '#ffd700', glow: 'rgba(255,215,0,0.6)', label: '01', badge: '👑' },
  { color: '#c0c0c0', glow: 'rgba(192,192,192,0.5)', label: '02', badge: '⚡' },
  { color: '#cd7f32', glow: 'rgba(205,127,50,0.5)', label: '03', badge: '🔥' },
  { color: '#6b7280', glow: 'rgba(107,114,128,0.3)', label: '04', badge: '·' },
  { color: '#6b7280', glow: 'rgba(107,114,128,0.3)', label: '05', badge: '·' },
];

export function Leaderboard({ scores }: LeaderboardProps) {
  return (
    <motion.div
      className="w-full max-w-2xl mx-auto"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative rounded-lg overflow-hidden"
        style={{ background: 'rgba(13,17,23,0.95)', border: '1px solid rgba(0,212,255,0.15)' }}>

        {/* Top accent */}
        <div className="absolute top-0 left-0 right-0 h-[1px]"
          style={{ background: 'linear-gradient(90deg, transparent, #00d4ff, #a855f7, transparent)' }} />

        {/* Header */}
        <div className="relative px-5 py-4 flex items-center gap-3"
          style={{ borderBottom: '1px solid rgba(0,212,255,0.1)', background: 'rgba(0,212,255,0.03)' }}>
          <Trophy className="w-4 h-4" style={{ color: '#ffd700', filter: 'drop-shadow(0 0 6px rgba(255,215,0,0.8))' }} />
          <span className="font-display text-sm tracking-widest uppercase"
            style={{ fontFamily: 'var(--font-display)', color: '#00d4ff', letterSpacing: '0.2em' }}>
            High Scores
          </span>
          <div className="ml-auto text-xs font-mono-game opacity-40" style={{ fontFamily: 'var(--font-mono)', color: '#00d4ff' }}>
            top_{scores.length || 0}
          </div>
        </div>

        {scores.length === 0 ? (
          <div className="py-12 text-center">
            <motion.div
              animate={{ opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <p className="font-mono-game text-sm tracking-wider"
                style={{ color: 'rgba(107,114,128,0.8)', fontFamily: 'var(--font-mono)' }}>
                &gt; awaiting_entries...
              </p>
              <p className="font-mono-game text-xs mt-2"
                style={{ color: 'rgba(107,114,128,0.4)', fontFamily: 'var(--font-mono)' }}>
                complete a game to set your record
              </p>
            </motion.div>
          </div>
        ) : (
          <div>
            {scores.map((score, i) => {
              const rank = RANK_CONFIG[i] || RANK_CONFIG[4];
              return (
                <motion.div
                  key={score.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.1 + i * 0.07 }}
                  className="relative flex items-center gap-4 px-5 py-3 group"
                  style={{
                    borderBottom: i < scores.length - 1 ? '1px solid rgba(0,212,255,0.06)' : 'none',
                  }}
                >
                  {/* Hover bg */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200"
                    style={{ background: `linear-gradient(90deg, ${rank.color}08, transparent)` }}
                  />

                  {/* Rank badge */}
                  <div className="relative flex-shrink-0 w-9 h-9 rounded flex items-center justify-center"
                    style={{
                      background: `${rank.color}12`,
                      border: `1px solid ${rank.color}40`,
                    }}>
                    <span className="text-base leading-none">{rank.badge}</span>
                  </div>

                  {/* WPM — main stat */}
                  <div className="flex-shrink-0">
                    <span
                      className="text-2xl font-bold leading-none"
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: rank.color,
                        textShadow: `0 0 12px ${rank.glow}`,
                      }}
                    >
                      {score.wpm}
                    </span>
                    <span className="text-xs ml-1" style={{ fontFamily: 'var(--font-mono)', color: `${rank.color}60` }}>
                      wpm
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="w-[1px] h-6 self-center flex-shrink-0"
                    style={{ background: 'rgba(0,212,255,0.1)' }} />

                  {/* Secondary stats */}
                  <div className="flex-1 min-w-0">
                    <div className="flex gap-3 text-xs" style={{ fontFamily: 'var(--font-mono)' }}>
                      <span style={{ color: '#00ff88' }}>{score.accuracy}%</span>
                      <span style={{ color: 'rgba(107,114,128,0.6)' }}>acc</span>
                      <span style={{ color: 'rgba(0,212,255,0.5)' }}>·</span>
                      <span style={{ color: 'rgba(226,232,240,0.5)' }}>{score.wordsTyped}</span>
                      <span style={{ color: 'rgba(107,114,128,0.6)' }}>words</span>
                    </div>
                  </div>

                  {/* Date */}
                  <div className="flex-shrink-0 text-right">
                    <p className="text-xs" style={{ fontFamily: 'var(--font-mono)', color: 'rgba(107,114,128,0.5)' }}>
                      {new Date(score.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Bottom accent */}
        <div className="absolute bottom-0 left-0 right-0 h-[1px]"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(168,85,247,0.4), transparent)' }} />
      </div>
    </motion.div>
  );
}