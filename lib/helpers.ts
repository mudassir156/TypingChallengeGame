/**
 * Helper Functions for Speed Typing Challenge
 */

/**
 * Format time display (e.g., "01:23")
 */
export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Format large numbers with commas (e.g., "1,234")
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US').format(num);
}

/**
 * Get performance level based on WPM
 */
export function getPerformanceLevel(wpm: number): 'beginner' | 'intermediate' | 'advanced' | 'expert' {
  if (wpm < 40) return 'beginner';
  if (wpm < 60) return 'intermediate';
  if (wpm < 100) return 'advanced';
  return 'expert';
}

/**
 * Get performance emoji based on WPM
 */
export function getPerformanceEmoji(wpm: number): string {
  const level = getPerformanceLevel(wpm);
  const emojis = {
    beginner: '🌱',
    intermediate: '🚀',
    advanced: '⚡',
    expert: '🔥',
  };
  return emojis[level];
}

/**
 * Get accuracy level based on percentage
 */
export function getAccuracyLevel(accuracy: number): 'poor' | 'fair' | 'good' | 'excellent' {
  if (accuracy < 50) return 'poor';
  if (accuracy < 75) return 'fair';
  if (accuracy < 90) return 'good';
  return 'excellent';
}

/**
 * Get accuracy emoji based on percentage
 */
export function getAccuracyEmoji(accuracy: number): string {
  const level = getAccuracyLevel(accuracy);
  const emojis = {
    poor: '❌',
    fair: '⚠️',
    good: '✅',
    excellent: '⭐',
  };
  return emojis[level];
}

/**
 * Compare two scores and return the difference
 */
export function compareScores(score1: number, score2: number): { diff: number; improvement: boolean } {
  const diff = score1 - score2;
  return {
    diff: Math.abs(diff),
    improvement: diff > 0,
  };
}

/**
 * Get encouragement message based on performance
 */
export function getEncouragementMessage(wpm: number, accuracy: number): string {
  if (wpm > 100 && accuracy > 95) {
    return 'Incredible performance! You are a typing master!';
  }
  if (wpm > 80 && accuracy > 90) {
    return 'Excellent work! Keep practicing to improve further.';
  }
  if (wpm > 60 && accuracy > 85) {
    return 'Great job! You are making solid progress.';
  }
  if (wpm > 40 && accuracy > 80) {
    return 'Good effort! Practice makes perfect.';
  }
  if (wpm > 0) {
    return 'Nice try! Keep practicing to improve your speed.';
  }
  return 'Ready for another round? You can do better!';
}

/**
 * Format date for leaderboard display
 */
export function formatLeaderboardDate(timestamp: number): string {
  const date = new Date(timestamp);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (date.toDateString() === today.toDateString()) {
    return 'Today';
  }
  if (date.toDateString() === yesterday.toDateString()) {
    return 'Yesterday';
  }

  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined,
  });
}

/**
 * Check if score should be saved (not too close to recent scores)
 */
export function shouldSaveScore(newWpm: number, recentScores: Array<{ wpm: number }>): boolean {
  // Allow saving if it's a new record
  if (recentScores.length === 0) return true;

  // Don't save if very similar to the most recent score (within 5 WPM)
  const lastScore = recentScores[recentScores.length - 1];
  return Math.abs(newWpm - lastScore.wpm) > 5;
}

/**
 * Generate a unique game session ID
 */
export function generateSessionId(): string {
  return `game-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Calculate average WPM from multiple scores
 */
export function calculateAverageWPM(scores: Array<{ wpm: number }>): number {
  if (scores.length === 0) return 0;
  const total = scores.reduce((sum, score) => sum + score.wpm, 0);
  return Math.round(total / scores.length);
}

/**
 * Get personal best from scores
 */
export function getPersonalBest(scores: Array<{ wpm: number }>): number | null {
  if (scores.length === 0) return null;
  return Math.max(...scores.map((s) => s.wpm));
}

/**
 * Calculate WPM improvement percentage
 */
export function calculateImprovement(currentWPM: number, previousWPM: number): number | null {
  if (previousWPM === 0) return null;
  return Math.round(((currentWPM - previousWPM) / previousWPM) * 100);
}
