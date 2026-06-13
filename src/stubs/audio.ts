import { useCallback } from 'react';
import type { AudioRef } from '../data/types';
import { useSettings } from '../state/SettingsContext';

/**
 * Stub audio playback. Logs to the console and resolves after a short
 * delay to simulate playback duration. The call signature is the
 * intended stable contract for swapping in real <audio> elements or a
 * TTS API later.
 */
export async function playAudio(ref: AudioRef): Promise<void> {
  console.info(`[audio stub] playing "${ref.id}"${ref.label ? ` (${ref.label})` : ''}`);
  return new Promise((resolve) => setTimeout(resolve, 600));
}

/** Returns a `playAudio` that is a no-op when the Parent Area sound toggle is off. */
export function usePlayAudio(): (ref: AudioRef) => Promise<void> {
  const { settings } = useSettings();
  return useCallback(
    (ref: AudioRef) => (settings.soundEnabled ? playAudio(ref) : Promise.resolve()),
    [settings.soundEnabled],
  );
}
