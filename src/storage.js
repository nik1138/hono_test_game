// Preference-only storage. Quiz progress and rounds are never stored.
// Change the prefix when you start a new game from this template.
export const STORAGE_KEYS = {
  theme: 'hono-test-game-theme',
  language: 'hono-test-game-language',
  questionMode: 'hono-test-game-question-mode',
  questionTopics: 'hono-test-game-question-topics',
  gameMode: 'hono-test-game-game-mode',
  timer: 'hono-test-game-timer',
};

export function readStoredValue(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStoredValue(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}
