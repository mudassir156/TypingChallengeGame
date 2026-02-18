'use client';

import { useState, useEffect, useCallback } from 'react';
import { HighScore } from '@/components/Leaderboard';

const STORAGE_KEY = 'typingGameScores';
const MAX_SCORES = 5;

export function useLeaderboard() {
  const [scores, setScores] = useState<HighScore[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load scores from localStorage on mount
  useEffect(() => {
    const loadScores = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          setScores(parsed);
        }
      } catch (error) {
        console.error('Failed to load scores:', error);
      } finally {
        setIsLoading(false);
      }
    };

    // Wait for hydration
    setIsLoading(true);
    loadScores();
  }, []);

  // Add new score
  const addScore = useCallback((score: Omit<HighScore, 'id' | 'timestamp'>) => {
    const newScore: HighScore = {
      ...score,
      id: `${Date.now()}-${Math.random()}`,
      timestamp: Date.now(),
    };

    setScores((prevScores) => {
      const updatedScores = [newScore, ...prevScores].sort((a, b) => b.wpm - a.wpm).slice(0, MAX_SCORES);
      
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedScores));
      } catch (error) {
        console.error('Failed to save scores:', error);
      }

      return updatedScores;
    });

    return newScore;
  }, []);

  // Clear all scores
  const clearScores = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      setScores([]);
    } catch (error) {
      console.error('Failed to clear scores:', error);
    }
  }, []);

  // Check if score is in top 5
  const isTopScore = useCallback((wpm: number) => {
    if (scores.length < MAX_SCORES) return true;
    return wpm > scores[scores.length - 1].wpm;
  }, [scores]);

  return {
    scores,
    isLoading,
    addScore,
    clearScores,
    isTopScore,
  };
}
