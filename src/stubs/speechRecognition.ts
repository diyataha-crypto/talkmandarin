import { useCallback, useEffect, useRef, useState } from 'react';

export type RecognitionState = 'idle' | 'listening' | 'processing' | 'done' | 'error';

export interface SpeechRecognitionResult {
  /** Stubbed transcript - always a canned success string for now. */
  transcript: string;
  /** Stubbed confidence score 0-1. */
  confidence: number;
}

export interface UseSpeechRecognitionReturn {
  state: RecognitionState;
  result: SpeechRecognitionResult | null;
  /** Call on hold-start. Transitions to 'listening'. */
  start: () => void;
  /** Call on hold-end. Transitions to 'processing', then 'done' with a canned result. */
  stop: () => void;
  /** Resets to 'idle' and clears any result. */
  reset: () => void;
}

const PROCESSING_DELAY_MS = 700;

const CANNED_RESULT: SpeechRecognitionResult = {
  transcript: '你好',
  confidence: 0.95,
};

/**
 * Stub hook mimicking a speech recognition lifecycle for hold-to-speak
 * UIs: start() -> 'listening'; stop() -> 'processing' (simulated delay)
 * -> 'done' with a canned result. Swap the internals later for the Web
 * Speech API or a native bridge - the returned shape should stay stable.
 */
export function useSpeechRecognition(): UseSpeechRecognitionReturn {
  const [state, setState] = useState<RecognitionState>('idle');
  const [result, setResult] = useState<SpeechRecognitionResult | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const start = useCallback(() => {
    setResult(null);
    setState('listening');
  }, []);

  const stop = useCallback(() => {
    setState((prev) => (prev === 'listening' ? 'processing' : prev));
    timeoutRef.current = setTimeout(() => {
      setResult(CANNED_RESULT);
      setState('done');
    }, PROCESSING_DELAY_MS);
  }, []);

  const reset = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setResult(null);
    setState('idle');
  }, []);

  return { state, result, start, stop, reset };
}
