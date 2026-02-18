'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { generateWords, calculateWPM, calculateAccuracy } from '@/lib/gameUtils';

export interface GameState {
  isGameActive: boolean;
  isGameOver: boolean;
  isPaused: boolean;
  gameKey: number; // increments each NEW game so Timer knows to reset
  words: string[];
  userInput: string;
  currentWordIndex: number;
  correctWords: number;
  totalWords: number;
  timeElapsed: number;
  wpm: number;
  accuracy: number;
  isNewHighScore: boolean;
}

const GAME_DURATION = 60;
const INITIAL_WORD_COUNT = 50;

const EMPTY_STATE: Omit<GameState, 'gameKey'> = {
  isGameActive: false,
  isGameOver: false,
  isPaused: false,
  words: [],
  userInput: '',
  currentWordIndex: 0,
  correctWords: 0,
  totalWords: 0,
  timeElapsed: 0,
  wpm: 0,
  accuracy: 0,
  isNewHighScore: false,
};

export function useTypingGame() {
  const [gameState, setGameState] = useState<GameState>({ ...EMPTY_STATE, gameKey: 0 });

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const pausedAtRef = useRef<number | null>(null);
  const totalPausedRef = useRef<number>(0);

  const clearTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
  };

  // NEW game — increments gameKey so Timer resets its display
  const startGame = useCallback(() => {
    clearTimer();
    totalPausedRef.current = 0;
    pausedAtRef.current = null;
    startTimeRef.current = Date.now();
    const words = generateWords(INITIAL_WORD_COUNT);
    setGameState((prev) => ({
      ...EMPTY_STATE,
      gameKey: prev.gameKey + 1, // <-- triggers Timer reset
      words,
      isGameActive: true,
    }));
  }, []);

  // PAUSE — stop ticking, record when we paused
  const pauseGame = useCallback(() => {
    clearTimer();
    pausedAtRef.current = Date.now();
    setGameState((prev) => ({ ...prev, isGameActive: false, isPaused: true }));
  }, []);

  // RESUME — add paused duration to offset so elapsed time stays correct
  const resumeGame = useCallback(() => {
    if (pausedAtRef.current) {
      totalPausedRef.current += Date.now() - pausedAtRef.current;
      pausedAtRef.current = null;
    }
    setGameState((prev) => ({ ...prev, isGameActive: true, isPaused: false }));
  }, []);

  // END game manually mid-session
  const endGame = useCallback(() => {
    clearTimer();
    setGameState((prev) => ({ ...prev, isGameActive: false, isGameOver: true, isPaused: false }));
  }, []);

  // RESET back to home screen
  const resetGame = useCallback(() => {
    clearTimer();
    startTimeRef.current = null;
    pausedAtRef.current = null;
    totalPausedRef.current = 0;
    setGameState((prev) => ({ ...EMPTY_STATE, gameKey: prev.gameKey }));
  }, []);

  // Timer tick — only active while isGameActive is true
  useEffect(() => {
    if (!gameState.isGameActive) return;

    timerRef.current = setInterval(() => {
      const elapsed = startTimeRef.current
        ? Math.floor((Date.now() - startTimeRef.current - totalPausedRef.current) / 1000)
        : 0;

      if (elapsed >= GAME_DURATION) {
        setGameState((prev) => ({
          ...prev,
          isGameActive: false,
          isGameOver: true,
          isPaused: false,
          timeElapsed: GAME_DURATION,
        }));
      } else {
        setGameState((prev) => ({ ...prev, timeElapsed: elapsed }));
      }
    }, 100);

    return clearTimer;
  }, [gameState.isGameActive]);

  const handleWordComplete = useCallback((word: string) => {
    setGameState((prev) => {
      if (!prev.isGameActive || prev.currentWordIndex >= prev.words.length) return prev;

      const isCorrect = word.toLowerCase() === prev.words[prev.currentWordIndex].toLowerCase();
      const newCorrect = isCorrect ? prev.correctWords + 1 : prev.correctWords;
      const newTotal = prev.totalWords + 1;
      const newWPM = calculateWPM(newCorrect, prev.timeElapsed || 1);
      const newAccuracy = calculateAccuracy(newCorrect, newTotal);
      const highScores = JSON.parse(localStorage.getItem('typingGameScores') || '[]');
      const isNewHighScore = newWPM > (highScores[0]?.wpm || 0);

      return {
        ...prev,
        currentWordIndex: prev.currentWordIndex + 1,
        correctWords: newCorrect,
        totalWords: newTotal,
        wpm: newWPM,
        accuracy: newAccuracy,
        isNewHighScore,
      };
    });
  }, []);

  const handleInputChange = useCallback((value: string) => {
    setGameState((prev) => ({ ...prev, userInput: value }));
  }, []);

  useEffect(() => () => clearTimer(), []);

  return {
    gameState,
    startGame,
    pauseGame,
    resumeGame,
    endGame,
    handleWordComplete,
    handleInputChange,
    resetGame,
    GAME_DURATION,
  };
}