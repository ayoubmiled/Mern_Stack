import React, { useState } from 'react';
import Counter from '../components/Counter';
import AutoTimer from '../components/AutoTimer';

// [S5] Hooks playground: the counter + the mount/unmount stopwatch toggle
export default function CounterPage() {
  const [showTimer, setShowTimer] = useState(true);

  return (
    <div className="counter-page">
      <Counter />
      <button
        className="btn btn-reset"
        onClick={() => setShowTimer(!showTimer)}
      >
        {showTimer ? 'Hide Stopwatch' : 'Show Stopwatch'}
      </button>
      {/* Conditional mounting exercises the useEffect cleanup function */}
      {showTimer && <AutoTimer />}
    </div>
  );
}
