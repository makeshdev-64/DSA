'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  addStudySeconds,
  applyAttempt,
  applyProblemSubmission,
  buildExportPayload,
  createDefaultProgress,
  importProgressJson,
  localDateKey,
  parseStoredProgress,
  resetProgress,
  reviewRevisionItem,
  STORAGE_KEY,
  toggleBookmark,
  type AttemptInput,
  type ProblemSubmissionInput,
  type ProgressState,
} from '@/lib/progress';

interface ProgressContextValue {
  state: ProgressState;
  hydrated: boolean;
  storageAvailable: boolean;
  storageMessage: string | null;
  recordAttempt: (input: AttemptInput) => void;
  recordSubmission: (input: ProblemSubmissionInput) => void;
  reviewItem: (itemId: string, recalled: boolean) => void;
  toggleBookmarkKey: (key: string) => void;
  resetAll: () => void;
  exportJson: () => string;
  importJson: (raw: string) => { ok: true } | { ok: false; error: string };
  addSeconds: (seconds: number) => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(() => createDefaultProgress());
  const [hydrated, setHydrated] = useState(false);
  const [storageAvailable, setStorageAvailable] = useState(true);
  const [storageMessage, setStorageMessage] = useState<string | null>(null);
  const storageOkRef = useRef(true);

  useEffect(() => {
    let loaded: ProgressState;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      loaded = parseStoredProgress(raw);
    } catch {
      // Private mode, disabled storage, or a SecurityError. The app still works in memory.
      loaded = createDefaultProgress();
      storageOkRef.current = false;
      setStorageAvailable(false);
      setStorageMessage('Browser storage is unavailable. Progress works for this visit only and will not be saved.');
    }
    setState(loaded);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      if (!storageOkRef.current) {
        storageOkRef.current = true;
        setStorageAvailable(true);
        setStorageMessage(null);
      }
    } catch {
      if (storageOkRef.current) {
        storageOkRef.current = false;
        setStorageAvailable(false);
        setStorageMessage('Could not save progress: browser storage is full or blocked. Progress works for this visit only.');
      }
    }
  }, [state, hydrated]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      setState(parseStoredProgress(event.newValue));
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Study-time heartbeat: count 30 seconds for each visible 30-second interval.
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      setState((previous) => addStudySeconds(previous, localDateKey(), 30, true));
    }, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const recordAttempt = useCallback((input: AttemptInput) => {
    setState((previous) => applyAttempt(previous, { ...input, now: input.now ?? new Date() }));
  }, []);

  const recordSubmission = useCallback((input: ProblemSubmissionInput) => {
    setState((previous) => applyProblemSubmission(previous, { ...input, now: input.now ?? new Date() }));
  }, []);

  const reviewItem = useCallback((itemId: string, recalled: boolean) => {
    setState((previous) => reviewRevisionItem(previous, itemId, recalled, new Date()));
  }, []);

  const toggleBookmarkKey = useCallback((key: string) => {
    setState((previous) => toggleBookmark(previous, key));
  }, []);

  const resetAll = useCallback(() => {
    setState(resetProgress(new Date()));
  }, []);

  const exportJson = useCallback(() => buildExportPayload(state, new Date()), [state]);

  const importJson = useCallback((raw: string): { ok: true } | { ok: false; error: string } => {
    const result = importProgressJson(raw, new Date());
    if (!result.ok) return result;
    setState(result.state);
    return { ok: true };
  }, []);

  const addSeconds = useCallback((seconds: number) => {
    setState((previous) => addStudySeconds(previous, localDateKey(), seconds, true));
  }, []);

  const value = useMemo<ProgressContextValue>(
    () => ({
      state,
      hydrated,
      storageAvailable,
      storageMessage,
      recordAttempt,
      recordSubmission,
      reviewItem,
      toggleBookmarkKey,
      resetAll,
      exportJson,
      importJson,
      addSeconds,
    }),
    [state, hydrated, storageAvailable, storageMessage, recordAttempt, recordSubmission, reviewItem, toggleBookmarkKey, resetAll, exportJson, importJson, addSeconds],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const context = useContext(ProgressContext);
  if (!context) throw new Error('useProgress must be used inside <ProgressProvider>.');
  return context;
}
