import { useState } from "react";

function Counter() {
  // Create state
  const [count, setCount] = useState(0);

  // Increase count
  const handleClick = () => {
    setCount(count + 1);
  };

  // Reset count
  const handleReset = () => {
    setCount(0);
  };

  return (
    <div>
      <h2>Here is the number of Counts: {count}</h2>

      <button
  onClick={handleClick}
  style={{
    backgroundColor: "green",
    padding: "10px 20px",
    margin: "10px",
    Radius: "50px",
    
  }}
>
  Click Me
</button>

      <button onClick={handleReset}>
        Reset
      </button>
    </div>
  );
}

export default Counter;