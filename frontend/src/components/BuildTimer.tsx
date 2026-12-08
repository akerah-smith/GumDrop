import { useEffect, useState } from "react";
import { useTimer, formatTime } from "../state/TimerContext";

export default function BuildTimer() {
  const { startedAt, finishedAt } = useTimer();
  const [now, setNow] = useState(performance.now());

  useEffect(() => {
    // Only tick while the timer is running
    if (startedAt === null || finishedAt !== null) return;
    const id = setInterval(() => setNow(performance.now()), 250);
    return () => clearInterval(id); // stop ticking when the screen goes away
  }, [startedAt, finishedAt]);

  if (startedAt === null) return null; // nothing to show before a category is picked

  const elapsed = (finishedAt ?? now) - startedAt;

  return (
    <div
      aria-label="Build time"
      style={{
        position: "fixed",
        top: 16,
        right: 16,
        padding: "4px 12px",
        borderRadius: 999,
        background: "rgba(0,0,0,0.5)",
        color: "white",
        fontSize: 18,
        fontVariantNumeric: "tabular-nums",
        zIndex: 1000,
        pointerEvents: "none",
      }}
    >
      ⏱ {formatTime(elapsed)}
    </div>
  );
}