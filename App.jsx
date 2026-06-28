import { useState, useCallback, memo } from "react";

const ExpensiveChild = memo(function ExpensiveChild({ onClick }) {
  let total = 0;
  for (let i = 0; i < 50_000_000; i++) total += Math.sqrt(i);

  return (
    <div style={{ border: "1px solid green", padding: 10, margin: 5 }}>
      <strong>Expensive Child (memo)</strong>
      <p>Result: {total.toFixed(2)}</p>
      <button onClick={onClick}>Expensive action</button>
      <p style={{ color: "green", fontSize: 12 }}>
        useCallback → same function reference → memo skips re-render ✅
      </p>
    </div>
  );
});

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

  const handleClick = useCallback(() => {
    console.log("clicked");
  }, []);

  return (
    <div style={{ padding: 20, fontFamily: "monospace" }}>
      <h2>With useCallback</h2>
      <p style={{ fontSize: 12, color: "gray" }}>
        Click cheap child → parent re-renders → but handleClick is same
        reference → memo skips expensive child re-render!
      </p>
      <div style={{ border: "2px dashed gray", padding: 10 }}>
        <strong>Parent</strong>
        <ExpensiveChild onClick={handleClick} />
        <CheapChild count={count} onClick={() => setCount((c) => c + 1)} />
      </div>
    </div>
  );
}
