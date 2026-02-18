/**
 * Speed Typing Challenge - Application Configuration
 * 
 * This file contains customizable settings for the typing game.
 * Modify these values to adjust game behavior and appearance.
 */

export const GAME_CONFIG = {
  // Game Settings
  GAME_DURATION: 60, // Duration in seconds (default: 60 for 1 minute)
  INITIAL_WORD_COUNT: 50, // Number of words to load at game start
  MAX_LEADERBOARD_SCORES: 5, // Maximum high scores to store

  // UI Settings
  SHOW_WPM_LIVE: true, // Show WPM calculation in real-time
  SHOW_ACCURACY_LIVE: true, // Show accuracy in real-time
  AUTO_FOCUS_INPUT: true, // Auto-focus typing input on game start
  SHOW_LEADERBOARD_ON_START: true, // Show leaderboard on start screen

  // Animations
  ENABLE_ANIMATIONS: true, // Enable Framer Motion animations
  ANIMATION_DURATION: 0.3, // Default animation duration in seconds
  TIMER_PULSE_ANIMATION: true, // Pulse animation when time is low

  // Keyboard Settings
  WORD_SUBMIT_KEY: ' ', // Space key to submit word
  CLEAR_INPUT_KEY: 'Escape', // Escape key to clear input
  CASE_SENSITIVE: false, // Word matching case sensitivity

  // Scoring
  ACCURACY_GOOD_THRESHOLD: 80, // Accuracy % for "good" (green)
  ACCURACY_OK_THRESHOLD: 60, // Accuracy % for "okay" (yellow)

  // Colors (Tailwind CSS classes - can be customized in globals.css)
  PRIMARY_COLOR: 'primary', // Primary accent color
  ACCENT_COLOR: 'accent', // Accent color for highlights
  SUCCESS_COLOR: 'green-400', // Color for correct words
  ERROR_COLOR: 'destructive', // Color for incorrect words

  // Storage
  STORAGE_KEY: 'typingGameScores', // localStorage key for high scores
  PERSIST_SCORES: true, // Save scores to localStorage

  // Feature Flags
  ENABLE_HIGH_SCORES: true, // Enable high score tracking
  ENABLE_STATISTICS: true, // Enable detailed statistics
  DEBUG_MODE: false, // Enable debug logging
};

/**
 * Usage Examples:
 * 
 * // Change game duration to 90 seconds
 * GAME_CONFIG.GAME_DURATION = 90;
 * 
 * // Disable animations
 * GAME_CONFIG.ENABLE_ANIMATIONS = false;
 * 
 * // Make word matching case-sensitive
 * GAME_CONFIG.CASE_SENSITIVE = true;
 * 
 * // Store up to 10 high scores instead of 5
 * GAME_CONFIG.MAX_LEADERBOARD_SCORES = 10;
 */

// Validation function to ensure config values are valid
export function validateGameConfig(): boolean {
  if (GAME_CONFIG.GAME_DURATION < 10) {
    console.warn('Game duration too short (minimum 10 seconds)');
    GAME_CONFIG.GAME_DURATION = 10;
  }
  if (GAME_CONFIG.INITIAL_WORD_COUNT < 10) {
    console.warn('Word count too low (minimum 10)');
    GAME_CONFIG.INITIAL_WORD_COUNT = 10;
  }
  if (GAME_CONFIG.MAX_LEADERBOARD_SCORES < 1) {
    console.warn('Leaderboard size too low (minimum 1)');
    GAME_CONFIG.MAX_LEADERBOARD_SCORES = 1;
  }
  return true;
}

// Automatically validate config on import
validateGameConfig();

export default GAME_CONFIG;
