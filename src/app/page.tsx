"use client";

import { useState, useRef } from "react";

export default function Home() {
  const [seconds, setSeconds] = useState("");
  const [timeLeft, setTimeLeft] = useState(0);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = () => {
    if (!seconds) return;

    setTimeLeft(Number(seconds));

    if (intervalRef.current) return;

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current!);
          intervalRef.current = null;
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const resetTimer = () => {
    stopTimer();
    setTimeLeft(0);
    setSeconds("");
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>⏰ Countdown Timer</h1>

      <input
        placeholder="Enter seconds"
        value={seconds}
        onChange={(e) => setSeconds(e.target.value)}
        style={{ padding: "10px", marginTop: "20px" }}
      />

      <div style={{ marginTop: "20px" }}>
        <button onClick={startTimer} style={{ marginRight: "10px" }}>
          Start
        </button>

        <button onClick={stopTimer} style={{ marginRight: "10px" }}>
          Stop
        </button>

        <button onClick={resetTimer}>Reset</button>
      </div>

      <h2 style={{ marginTop: "20px" }}>Time Left: {timeLeft}s</h2>
    </div>
  );
}