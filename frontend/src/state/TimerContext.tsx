import { createContext, useContext, useState, type ReactNode } from "react";

type TimerState = {
  startedAt: number | null;   // when the category was picked
  finishedAt: number | null;  // when generation finished
  startTimer: () => void;
  stopTimer: () => void;
  resetTimer: () => void;
};

const TimerContext = createContext<TimerState | null>(null);

export function TimerProvider({ children }: { children: ReactNode }) {
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [finishedAt, setFinishedAt] = useState<number | null>(null);

  const startTimer = () => {
    setStartedAt(performance.now());
    setFinishedAt(null);
  };

  // Only stop once. If this gets called twice, keep the first finish time.
  const stopTimer = () => {
    setFinishedAt((prev) => prev ?? performance.now());
  };

  const resetTimer = () => {
    setStartedAt(null);
    setFinishedAt(null);
  };

  return (
    <TimerContext.Provider value={{ startedAt, finishedAt, startTimer, stopTimer, resetTimer }}>
      {children}
    </TimerContext.Provider>
  );
}

export function useTimer() {
  const ctx = useContext(TimerContext);
  if (!ctx) throw new Error("useTimer must be used inside <TimerProvider>");
  return ctx;
}

// Turns milliseconds into "m:ss", e.g. 102000 -> "1:42"
export function formatTime(ms: number) {
  // Never show a negative time. Right after starting, the display's "now" can be
  // a few milliseconds older than the start time.
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}