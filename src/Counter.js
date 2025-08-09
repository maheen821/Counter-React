import React, { useState, useEffect, useContext } from 'react';
import { ThemeContext } from './ThemeContext';
import CountDisplay from './CountDisplay';
import './App.css';

const Counter = () => {
  const [count, setCount] = useState(0);
  const { theme, toggleTheme } = useContext(ThemeContext);

  useEffect(() => {
    console.log(`Count changed to: ${count}`);
  }, [count]);

  return (
    <div className={`container theme-${theme}`}>
      <h2>Counter</h2>
      <CountDisplay count={count} />

      <div>
        <button onClick={() => setCount(count - 1)}>-</button>
        <button onClick={() => setCount(count + 1)}>+</button>
      </div>

      <br />

      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  );
};

export default Counter;
