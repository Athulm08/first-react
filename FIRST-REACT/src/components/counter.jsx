import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
    const [step, setStep] = useState(1);
  const handleClick = () => {
    setCount(count + Number(step));
  }

  return (
    <div>
      <h1>Count: {count}</h1>
      <select value={step} onChange={(e) => setStep(e.target.value)}>
        <option value="1">1</option>
        <option value="5">5</option>
        <option value="10">10</option>
        <option value="1000">1000</option>
        
        
      </select>
      <br></br>
      <button onClick={handleClick}>Increment</button>
    </div>
  );
};

export default Counter;
