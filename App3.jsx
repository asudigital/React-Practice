import { useState, useMemo } from "react";

function heavyCalculation(base) {
  let result = 0;
  for (let i = 0; i < 50_000_000; i++) result += Math.sqrt(i + base);
  return result.toFixed(2);
}

// UseMemo memoizes the calculated value
// UseCallback memoizes the function

function ExpensiveChild({ base }) {
  const computed = useMemo(() => heavyCalculation(base), [base]);
  return (
    <div style={{ border: "1px solid green", padding: 10, margin: 5 }}>
      <strong>Expensive Child</strong>
      <p>Result: {computed}</p>
      <p style={{ color: "green", fontSize: 12 }}>
        useMemo → only re-runs when base changes
      </p>
    </div>
  );
}

function CheapChild({ count, onClick }) {
  return (
    <div style={{ border: "1px solid blue", padding: 10, margin: 5 }}>
      <strong>Cheap Child</strong>
      <p>Count: {count}</p>
      <button onClick={onClick}>Click me</button>
    </div>
  );
}

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: 20, fontFamily: "monospace" }}>
      <h2>useMemo Demo</h2>
      <p style={{ fontSize: 12, color: "gray" }}>
        Clicking cheap child → parent re-renders → but expensive child skips the
        50M loop thanks to useMemo
      </p>
      <div style={{ border: "2px dashed gray", padding: 10 }}>
        <strong>Parent</strong>
        <ExpensiveChild base={42} />
        <CheapChild count={count} onClick={() => setCount((c) => c + 1)} />
      </div>
    </div>
  );
}
