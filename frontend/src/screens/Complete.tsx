import { useTimer, formatTime } from "../state/TimerContext";

type Props = {
  category: string;
  projectName: string;
  onPreview: () => void;   // goes to the preview screen (#5)
  onGetTag: () => void;    // goes to NFC dispensing (#13)
};

export default function Complete({ category, projectName, onPreview, onGetTag }: Props) {
  const { startedAt, finishedAt } = useTimer();
  const finalTime =
    startedAt !== null && finishedAt !== null ? formatTime(finishedAt - startedAt) : "--:--";

  return (
    <main style={{ textAlign: "center", padding: 32 }}>
      <h1>Your project is ready! 🎉</h1>
      <p style={{ fontSize: 48, fontWeight: "bold" }}>{finalTime}</p>
      <p>Category: {category}</p>
      <p>Project: {projectName}</p>
      <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
        <button onClick={onPreview}>Preview project</button>
        <button onClick={onGetTag}>Get my NFC tag</button>
      </div>
    </main>
  );
}