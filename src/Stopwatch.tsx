import { useState, useRef } from "react";

function Stopwatch() {
  const [startTime, setStartTime] = useState<number | undefined>();
  const [now, setNow] = useState<number | undefined>();
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<number | undefined>(undefined);

  function handleStartStop(isRunning: boolean) {
    if (isRunning) {
      clearInterval(intervalRef.current);
      setRunning(false);
    } else {
      // Start counting.
      setStartTime(Date.now());
      setNow(Date.now());

      clearInterval(intervalRef.current);
      intervalRef.current = setInterval(() => {
        // Update the current time every 10ms.
        setNow(Date.now());
      }, 10);
      setRunning(true);
    }
  }

  let secondsPassed = 0;
  if (startTime != null && now != null) {
    secondsPassed = (now - startTime) / 1000;
  }

  return (
    <>
      <span>{secondsPassed.toFixed(3)}</span>
      <button onClick={() => handleStartStop(running)}>
        {running ? "Stop" : "Start"}
      </button>
    </>
  );
}

export { Stopwatch };
