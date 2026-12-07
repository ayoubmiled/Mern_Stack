import React, { useState, useEffect } from 'react';

// [S5] AutoTimer: background setInterval managed by useEffect + cleanup.
// Hiding the component proves zero memory leak in the browser console.
export default function AutoTimer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    let intervalId = null;
    if (isRunning) {
      // 1. Start the timer
      intervalId = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    // 2. MANDATORY CLEANUP: called when isRunning toggles or on unmount
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isRunning]); // only re-runs when isRunning changes

  return (
    <div className="timer-box">
      <span>
        Auto Stopwatch: <strong>{seconds}s</strong>
      </span>
      <button className="btn btn-small" onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? 'Pause' : 'Resume'}
      </button>
    </div>
  );
}
