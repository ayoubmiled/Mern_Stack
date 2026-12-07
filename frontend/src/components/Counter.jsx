import React, { useState, useEffect } from 'react';

// [S5] Counter: the complete useState + useEffect showcase
// with all 3 graded challenges implemented (bounds, history persistence, keyboard)
export default function Counter() {
  const MIN = -50; // [S5 Challenge 1] lower bound
  const MAX = 50; // [S5 Challenge 1] upper bound

  // [S5] Reactive state, initialized from localStorage (survives F5)
  const [count, setCount] = useState(() => {
    const saved = localStorage.getItem('mon_compteur_valeur');
    return saved !== null ? parseInt(saved, 10) : 0;
  });
  const [step, setStep] = useState(1);
  const [message, setMessage] = useState('No clicks yet');
  const [totalClics, setTotalClics] = useState(0);
  const [historique, setHistorique] = useState(() => {
    // [S5 Challenge 2] restore the FULL history after a page refresh
    try {
      const saved = localStorage.getItem('mon_compteur_historique');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // ----- Handlers (declared BEFORE the effects that reuse them) -----

  const applyChange = (delta) => {
    const next = count + delta;
    // [S5 Challenge 1] threshold guards
    if (next > MAX) {
      setMessage('Maximum threshold of 50 reached!');
      return;
    }
    if (next < MIN) {
      setMessage('Minimum threshold of -50 reached!');
      return;
    }
    setCount(next);
    setTotalClics(totalClics + 1);
    const action = (delta > 0 ? '+' : '-') + Math.abs(delta);
    // [S5] GOLDEN RULE: never mutate in place -> create a NEW array (spread)
    setHistorique([...historique, action]);
    setMessage((delta > 0 ? 'Added ' : 'Subtracted ') + Math.abs(delta));
  };

  const handleIncrement = () => applyChange(step);
  const handleDecrement = () => applyChange(-step);

  const handleReset = () => {
    setCount(0);
    setMessage('Reset to zero');
    setTotalClics(totalClics + 1);
    setHistorique([]);
  };

  // ----- Effects -----

  // [S5] EFFECT A: synchronize the browser tab title with the counter
  useEffect(() => {
    document.title = 'Counter: ' + count;
  }, [count]);

  // [S5] EFFECT B: persist the counter value to localStorage
  useEffect(() => {
    localStorage.setItem('mon_compteur_valeur', count.toString());
  }, [count]);

  // [S5 Challenge 2] EFFECT C: persist the history array (JSON serialized)
  useEffect(() => {
    localStorage.setItem('mon_compteur_historique', JSON.stringify(historique));
  }, [historique]);

  // [S5 Challenge 3] EFFECT D: keyboard control (ArrowUp / ArrowDown).
  // The listener is re-attached whenever the relevant state changes so the
  // threshold guards always read FRESH values, and the cleanup function
  // removes it to avoid duplicate listeners (memory leak prevention).
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowUp') handleIncrement();
      if (e.key === 'ArrowDown') handleDecrement();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [count, step, totalClics, historique]);

  // Dynamic styling based on the counter sign
  const getStyleClass = () => {
    if (count > 0) return 'counter-display positive';
    if (count < 0) return 'counter-display negative';
    return 'counter-display zero';
  };

  return (
    <div className="counter-card">
      <div className={getStyleClass()}>{count}</div>

      <div className="btn-group">
        <button
          className="btn btn-dec"
          onClick={handleDecrement}
          disabled={count - step < MIN}
        >
          -{step}
        </button>
        <button className="btn btn-reset" onClick={handleReset}>
          Reset
        </button>
        <button
          className="btn btn-inc"
          onClick={handleIncrement}
          disabled={count + step > MAX}
        >
          +{step}
        </button>
      </div>

      <div className="step-control">
        <label>Increment Step: </label>
        <select
          value={step}
          onChange={(e) => setStep(parseInt(e.target.value, 10))}
        >
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="5">5</option>
          <option value="10">10</option>
        </select>
      </div>

      <div className="history-card">
        <p>
          <strong>Last Action:</strong> {message}
        </p>
        <p>
          <strong>Total Clicks:</strong> {totalClics}
        </p>
        {historique.length > 0 && (
          <p>
            <strong>History:</strong> {historique.join(', ')}
          </p>
        )}
        <small>Tip: use the ArrowUp / ArrowDown keys.</small>
      </div>
    </div>
  );
}
