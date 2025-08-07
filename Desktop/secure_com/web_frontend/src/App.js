import React, { useState } from 'react';
import { selfDestruct } from './selfDestruct';

function App() {
  const [attempts, setAttempts] = useState(0);
  const [input, setInput] = useState('');
  const correctPassword = 'secure'; // Placeholder, should be checked via backend

  const handleLogin = (e) => {
    e.preventDefault();
    if (input !== correctPassword) {
      selfDestruct();
    } else {
      alert('Login successful!');
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Secure Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="password"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Enter password"
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default App;
