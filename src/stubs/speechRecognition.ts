import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export type RecognitionState = 'idle' | 'listening' | 'processing' | 'done';

export interface SpeechRecognitionResult {
  /** What the browser heard, or '' if nothing was recognized. */
  transcript: string;
  /** Recognizer confidence 0-1 (not always provided by the browser). */
  confidence: number;
  /**
   * Whether `transcript` matches the expected text passed to
   * `useSpeechRecognition`. `undefined` when no expected text was given
   * (e.g. Free Speak), since there's nothing to grade against.
   */
  isMatch?: boolean;
}

export interface UseSpeechRecognitionReturn {
  state: RecognitionState;
  result: SpeechRecognitionResult | null;
  /** False if this browser doesn't support the Web Speech API at all. */
  supported: boolean;
  /** Call on hold-start. Begins listening to the microphone. */
  start: () => void;
  /** Call on hold-end. Finalizes recognition; transitions through 'processing' to 'done'. */
  stop: () => void;
  /** Resets to 'idle' and clears any result. */
  reset: () => void;
}

// --- Minimal Web Speech API typings (not in lib.dom.d.ts) ---

interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResultLike {
  readonly length: number;
  item(index: number): SpeechRecognitionAlternativeLike;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionResultListLike {
  readonly length: number;
  item(index: number): SpeechRecognitionResultLike;
  [index: number]: SpeechRecognitionResultLike;
}

interface SpeechRecognitionEventLike extends Event {
  resultIndex: number;
  results: SpeechRecognitionResultListLike;
}

interface SpeechRecognitionLike extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: Event) => void) | null;
  onend: ((event: Event) => void) | null;
}

interface SpeechRecognitionConstructorLike {
  new (): SpeechRecognitionLike;
}

function getSpeechRecognitionCtor(): SpeechRecognitionConstructorLike | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructorLike;
    webkitSpeechRecognition?: SpeechRecognitionConstructorLike;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

/** Strips whitespace and punctuation so transcripts compare cleanly against target text. */
function normalize(text: string): string {
  return text.replace(/[\s,，。！？!?.、·"'“”‘’]/g, '').toLowerCase();
}

function computeMatch(transcript: string, expected: string | undefined): boolean | undefined {
  if (expected === undefined) return undefined;
  const heard = normalize(transcript);
  const target = normalize(expected);
  if (!heard || !target) return false;
  return heard === target || heard.includes(target) || target.includes(heard);
}

/**
 * Hold-to-speak microphone recognition backed by the browser's Web Speech
 * API. `start()`/`stop()` wrap the native recognizer, so the result only
 * arrives once the browser has actually heard (or failed to hear) speech -
 * nothing is graded as correct until real audio comes back.
 *
 * Pass `expectedText` (the target hanzi/phrase) to grade the transcript via
 * `result.isMatch`. Omit it for open-ended prompts (Free Speak).
 */
export function useSpeechRecognition(expectedText?: string): UseSpeechRecognitionReturn {
  const [state, setState] = useState<RecognitionState>('idle');
  const [result, setResult] = useState<SpeechRecognitionResult | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const expectedRef = useRef(expectedText);

  useEffect(() => {
    expectedRef.current = expectedText;
  }, [expectedText]);

  const RecognitionCtor = useMemo(() => getSpeechRecognitionCtor(), []);
  const supported = RecognitionCtor !== null;

  useEffect(() => {
    return () => {
      recognitionRef.current?.abort();
    };
  }, []);

  const start = useCallback(() => {
    if (!RecognitionCtor) return;

    const recognition = new RecognitionCtor();
    recognition.lang = 'zh-CN';
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const alt = event.results[event.results.length - 1]?.[0];
      const transcript = alt?.transcript ?? '';
      const confidence = alt?.confidence ?? 0;
      setResult({ transcript, confidence, isMatch: computeMatch(transcript, expectedRef.current) });
      setState('done');
    };
    recognition.onerror = () => {
      setResult({ transcript: '', confidence: 0, isMatch: computeMatch('', expectedRef.current) });
      setState('done');
    };
    recognition.onend = () => {
      // If no result/error event ever fired (e.g. silence), still resolve to 'done'.
      setState('done');
      setResult((prev) => prev ?? { transcript: '', confidence: 0, isMatch: computeMatch('', expectedRef.current) });
    };

    recognitionRef.current = recognition;
    setResult(null);
    setState('listening');
    recognition.start();
  }, [RecognitionCtor]);

  const stop = useCallback(() => {
    setState((prev) => (prev === 'listening' ? 'processing' : prev));
    recognitionRef.current?.stop();
  }, []);

  const reset = useCallback(() => {
    recognitionRef.current?.abort();
    setResult(null);
    setState('idle');
  }, []);

  return { state, result, supported, start, stop, reset };
}
