'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

interface TypingInputProps {
  value: string;
  onChange: (value: string) => void;
  onComplete: (word: string) => void;
  disabled: boolean;
  placeholder?: string;
  autoFocus?: boolean;
}

export function TypingInput({
  value,
  onChange,
  onComplete,
  disabled,
  placeholder = 'Start typing...',
  autoFocus = true,
}: TypingInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [lastChar, setLastChar] = useState('');

  useEffect(() => {
    if (autoFocus && inputRef.current && !disabled) {
      inputRef.current.focus();
    }
  }, [autoFocus, disabled]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setLastChar(newValue.slice(-1));
    onChange(newValue);

    if (newValue.endsWith(' ') && newValue.trim().length > 0) {
      const word = newValue.trim();
      onComplete(word);
      onChange('');
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      onChange('');
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <motion.div
      className="w-full max-w-2xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="relative group">
        {/* Animated border glow */}
        <motion.div
          className="absolute -inset-[1px] rounded-lg pointer-events-none"
          animate={isFocused && !disabled ? {
            boxShadow: [
              '0 0 15px rgba(0,212,255,0.3), inset 0 0 15px rgba(0,212,255,0.05)',
              '0 0 30px rgba(0,212,255,0.5), inset 0 0 20px rgba(0,212,255,0.08)',
              '0 0 15px rgba(0,212,255,0.3), inset 0 0 15px rgba(0,212,255,0.05)',
            ],
          } : {
            boxShadow: '0 0 0px rgba(0,212,255,0)',
          }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            border: isFocused && !disabled
              ? '1px solid rgba(0,212,255,0.6)'
              : '1px solid rgba(0,212,255,0.15)',
            borderRadius: '0.5rem',
            transition: 'border-color 0.3s',
          }}
        />

        {/* Corner marks */}
        <div className="absolute top-0 left-0 w-3 h-3 pointer-events-none"
          style={{ borderTop: '2px solid var(--cyan)', borderLeft: '2px solid var(--cyan)', opacity: disabled ? 0.2 : 0.8 }} />
        <div className="absolute top-0 right-0 w-3 h-3 pointer-events-none"
          style={{ borderTop: '2px solid var(--cyan)', borderRight: '2px solid var(--cyan)', opacity: disabled ? 0.2 : 0.8 }} />
        <div className="absolute bottom-0 left-0 w-3 h-3 pointer-events-none"
          style={{ borderBottom: '2px solid var(--cyan)', borderLeft: '2px solid var(--cyan)', opacity: disabled ? 0.2 : 0.8 }} />
        <div className="absolute bottom-0 right-0 w-3 h-3 pointer-events-none"
          style={{ borderBottom: '2px solid var(--cyan)', borderRight: '2px solid var(--cyan)', opacity: disabled ? 0.2 : 0.8 }} />

        {/* Label */}
        <div className="absolute -top-5 left-0 font-mono-game text-xs tracking-widest uppercase"
          style={{ color: 'rgba(0,212,255,0.4)', fontFamily: 'var(--font-mono)' }}>
          input
        </div>

        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          disabled={disabled}
          placeholder={placeholder}
          className="w-full px-5 py-4 rounded-lg text-base md:text-lg transition-all duration-200"
          style={{
            background: 'rgba(13,17,23,0.9)',
            border: 'none',
            outline: 'none',
            color: disabled ? 'rgba(107,114,128,0.7)' : '#e2e8f0',
            fontFamily: 'var(--font-mono)',
            letterSpacing: '0.08em',
            caretColor: 'var(--cyan)',
            cursor: disabled ? 'not-allowed' : 'text',
          }}
          autoComplete="off"
          spellCheck="false"
        />

        {/* Status strip at bottom */}
        <div className="absolute bottom-0 left-4 right-4 h-[1px]"
          style={{
            background: disabled
              ? 'rgba(107,114,128,0.2)'
              : isFocused
              ? 'linear-gradient(90deg, transparent, var(--cyan), transparent)'
              : 'rgba(0,212,255,0.1)',
            transition: 'background 0.3s',
          }}
        />
      </div>

      {/* Hint */}
      <AnimatePresence>
        {value && !disabled && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="mt-3 flex items-center justify-center gap-2"
          >
            <kbd className="px-2 py-0.5 rounded text-xs font-mono-game"
              style={{
                background: 'rgba(0,212,255,0.1)',
                border: '1px solid rgba(0,212,255,0.3)',
                color: 'var(--cyan)',
                fontFamily: 'var(--font-mono)',
              }}>
              SPACE
            </kbd>
            <span className="text-xs" style={{ color: 'rgba(107,114,128,0.8)', fontFamily: 'var(--font-mono)' }}>
              to submit word
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}