import { useCallback } from 'react';
import { useSettings } from '../state/SettingsContext';

/** Resolves once the speechSynthesis voice list has loaded (it can be empty on first call). */
function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) return Promise.resolve(voices);

  return new Promise((resolve) => {
    const handle = () => {
      window.speechSynthesis.removeEventListener('voiceschanged', handle);
      resolve(window.speechSynthesis.getVoices());
    };
    window.speechSynthesis.addEventListener('voiceschanged', handle);
    // Fallback in case 'voiceschanged' never fires on this browser.
    setTimeout(() => resolve(window.speechSynthesis.getVoices()), 250);
  });
}

/**
 * Speaks Mandarin text aloud using the browser's built-in text-to-speech
 * (Web Speech Synthesis API) - runs entirely on-device, no network calls.
 * `rate` follows the SpeechSynthesisUtterance convention (1 = normal speed).
 */
export async function playAudio(text: string, rate = 1): Promise<void> {
  if (typeof window === 'undefined' || !window.speechSynthesis) return;

  window.speechSynthesis.cancel();
  const voices = await loadVoices();
  const voice = voices.find((v) => v.lang === 'zh-CN') ?? voices.find((v) => v.lang.startsWith('zh'));

  return new Promise((resolve) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = rate;
    if (voice) utterance.voice = voice;
    utterance.onend = () => resolve();
    utterance.onerror = () => resolve();
    window.speechSynthesis.speak(utterance);
  });
}

/** Returns a `playAudio` that is a no-op when the Parent Area sound toggle is off. */
export function usePlayAudio(): (text: string, rate?: number) => Promise<void> {
  const { settings } = useSettings();
  return useCallback(
    (text: string, rate?: number) => (settings.soundEnabled ? playAudio(text, rate) : Promise.resolve()),
    [settings.soundEnabled],
  );
}
