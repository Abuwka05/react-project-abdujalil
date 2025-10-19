import React, { useState, useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <div className="container">
      <h2>Counter Value</h2>
      <h1 style={{ fontSize: "72px", margin: "20px 0" }}>{count}</h1>

      <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
        <button onClick={() => setCount(count + 1)}>➕ Increment</button>
        <button onClick={() => setCount(count > 0 ? count - 1 : 0)} disabled={count === 0}>
          ➖ Decrement
        </button>
        <button onClick={() => setCount(0)}>🔄 Reset</button>
      </div>
    </div>
  );
}

export default Counter;
