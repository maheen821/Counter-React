import React from 'react';
import { ThemeProvider } from './ThemeContext';
import Counter from './Counter';

const App = () => (
  <ThemeProvider>
    <Counter />
  </ThemeProvider>
);

export default App;
