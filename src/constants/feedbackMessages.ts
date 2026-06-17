/** Pools of feedback copy so repeated attempts don't show the exact same line. */

export const CORRECT_MESSAGES = [
  'Great pronunciation!',
  'Nice job!',
  'You got it!',
  'Perfect!',
  'Awesome speaking!',
];

export const INCORRECT_MESSAGES = [
  "Not quite - let's try that again!",
  'Close! Listen again and try once more.',
  "That's not it yet - one more try!",
  'Almost there - give it another go!',
];

export const ATTEMPTED_MESSAGES = [
  'Nice work practicing!',
  'Good effort - keep it up!',
  'Great practice!',
  "You're getting the hang of it!",
];

export const UNSUPPORTED_MESSAGE =
  "This browser doesn't support speech recognition, so we can't listen yet - tap Continue when you're ready.";

export function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}
