'use client';
import { useState } from 'react';

export default function RegisterPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    if (res.ok) {
      setMessage('Registration successful!');
      setUsername('');
      setPassword('');
    } else {
      setMessage('Registration failed.');
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Register</h2>
      <form onSubmit={handleRegister} className="mb-4">
        <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" className="border p-2 mr-2" />
        <input value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" type="password" className="border p-2 mr-2" />
        <button type="submit" className="bg-green-500 text-white p-2">Register</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}
