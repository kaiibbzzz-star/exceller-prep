import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  function addOne() {
    setCount((current) => current + 1);
  }

  function addThree() {
    setCount((current) => current + 1);
    setCount((current) => current + 1);
    setCount((current) => current + 1);
  }

  return (
    <main>
      <h1>Click counter</h1>
      <p data-testid="count">{count}</p>
      <button type="button" onClick={addOne}>
        Add 1
      </button>
      <button type="button" onClick={addThree}>
        Add 3
      </button>
      <button type="button" onClick={() => setCount(0)}>
        Reset
      </button>
      <small>Debug build: {count >= 0 ? 'ready' : 'idle'}</small>
    </main>
  );
}
