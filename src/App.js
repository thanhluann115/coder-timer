import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [splits, setSplits] = useState([]);

  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const startTimer = () => {
    if (!isRunning) {
      setIsRunning(true);
    }
  };

  const stopTimer = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
  };

  const resetTimer = () => {
    stopTimer();
    setTime(0);
    setSplits([]);
  };

  const splitTimer = () => {
    setSplits([...splits, formatTime(time)]);
  };

  const formatTime = (time) => {
    const hours = Math.floor(time / 3600000);
    const minutes = Math.floor((time % 3600000) / 60000);
    const seconds = Math.floor((time % 60000) / 1000);

    return (
      String(hours).padStart(2, "0") +
      ":" +
      String(minutes).padStart(2, "0") +
      ":" +
      String(seconds).padStart(2, "0")
    );
  };

  return (
    <div className="container">
      <h1 className="title">Coder Timer 🚀</h1>

      <div className="timer-box">
        <h2>{formatTime(time)}</h2>

        <div className="buttons">
          <button onClick={startTimer} disabled={isRunning}>
            Start
          </button>

          <button onClick={stopTimer}>
            Stop
          </button>

          <button onClick={resetTimer}>
            Reset
          </button>

          <button onClick={splitTimer}>
            Split
          </button>
        </div>
      </div>

      <div className="split-box">
        <h3>Splits</h3>

        {splits.map((split, index) => (
          <p key={index}>
            #{index + 1} - {split}
          </p>
        ))}
      </div>
    </div>
  );
}

export default App;