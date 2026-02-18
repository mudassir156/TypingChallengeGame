'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useRef } from 'react';

interface WordListProps {
  words: string[];
  currentWordIndex: number;
  userInput: string;
}

type CharStatus = 'correct' | 'incorrect' | 'untyped' | 'extra';

function getCharStatuses(word: string, typed: string): CharStatus[] {
  return word.split('').map((char, i) => {
    if (i >= typed.length) return 'untyped';
    return typed[i] === char ? 'correct' : 'incorrect';
  });
}

function getTypedForIndex(words: string[], userInput: string, index: number): string {
  // We only have live input for the current word; past words are already submitted
  return '';
}

export function WordList({ words, currentWordIndex, userInput }: WordListProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const currentWordRef = useRef<HTMLDivElement>(null);

  // Scroll current word into view
  useEffect(() => {
    if (currentWordRef.current && containerRef.current) {
      currentWordRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [currentWordIndex]);

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div
        className="cyber-panel corner-accent rounded-lg p-6 md:p-8"
        style={{ border: '1px solid rgba(0,212,255,0.2)' }}
      >
        {/* Header bar */}
        <div className="flex items-center gap-2 mb-4 pb-3" style={{ borderBottom: '1px solid rgba(0,212,255,0.1)' }}>
          <div className="w-2 h-2 rounded-full bg-[#00d4ff] animate-pulse" />
          <span className="font-mono-game text-xs text-[#00d4ff] tracking-widest uppercase opacity-60">
            word_stream.exe
          </span>
          <div className="ml-auto font-mono-game text-xs opacity-40" style={{ color: '#00d4ff' }}>
            [{currentWordIndex}/{words.length}]
          </div>
        </div>

        {/* Words container */}
        <div
          ref={containerRef}
          className="flex flex-wrap gap-2 min-h-32 max-h-48 overflow-hidden relative"
        >
          {words.map((word, wordIndex) => {
            const isPast = wordIndex < currentWordIndex;
            const isCurrent = wordIndex === currentWordIndex;
            const isFuture = wordIndex > currentWordIndex;

            // For current word, show per-character status
            const charStatuses = isCurrent ? getCharStatuses(word, userInput) : null;

            return (
              <motion.div
                key={wordIndex}
                ref={isCurrent ? currentWordRef : null}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: isFuture ? 0.35 : 1, y: 0 }}
                transition={{ duration: 0.2, delay: Math.min(wordIndex * 0.01, 0.3) }}
                className="relative px-2 py-1 rounded font-mono-game text-base md:text-lg select-none"
                style={{
                  fontFamily: 'var(--font-mono)',
                  letterSpacing: '0.05em',
                  ...(isCurrent ? {
                    background: 'rgba(0,212,255,0.06)',
                    border: '1px solid rgba(0,212,255,0.35)',
                    animation: 'pulse-glow 1.8s ease-in-out infinite',
                  } : isPast ? {
                    background: 'transparent',
                    border: '1px solid transparent',
                  } : {
                    background: 'transparent',
                    border: '1px solid transparent',
                  })
                }}
              >
                {isCurrent ? (
                  // Per-character coloring for current word
                  <span className="relative">
                    {word.split('').map((char, ci) => {
                      const status = charStatuses![ci];
                      return (
                        <span
                          key={ci}
                          style={{
                            color: status === 'correct'
                              ? 'var(--green-neon)'
                              : status === 'incorrect'
                              ? 'var(--red-neon)'
                              : 'rgba(226,232,240,0.5)',
                            textShadow: status === 'correct'
                              ? '0 0 10px rgba(0,255,136,0.8)'
                              : status === 'incorrect'
                              ? '0 0 10px rgba(255,51,102,0.8)'
                              : 'none',
                            transition: 'color 0.1s, text-shadow 0.1s',
                          }}
                        >
                          {char}
                        </span>
                      );
                    })}
                    {/* Blinking cursor after last typed char */}
                    <motion.span
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                      style={{
                        display: 'inline-block',
                        width: '2px',
                        height: '1.1em',
                        background: 'var(--cyan)',
                        verticalAlign: 'text-bottom',
                        marginLeft: '1px',
                        boxShadow: '0 0 8px var(--cyan)',
                      }}
                    />
                  </span>
                ) : isPast ? (
                  // Past words — show as fully correct or incorrect
                  <span
                    style={{
                      color: 'rgba(0,255,136,0.6)',
                      textDecoration: 'none',
                    }}
                  >
                    {word}
                  </span>
                ) : (
                  // Future words
                  <span style={{ color: 'rgba(226,232,240,0.25)' }}>{word}</span>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}