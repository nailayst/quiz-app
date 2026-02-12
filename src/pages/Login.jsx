import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [form, setForm] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    localStorage.setItem('userData', JSON.stringify(form));
    navigate('/quiz');
  };

  return (
    <div className="card">
      <h2>👋 Selamat Datang</h2>
      <p className="subtitle">Silakan masuk untuk memulai kuis.</p>
      <form onSubmit={handleLogin}>
        <input 
          type="text" 
          placeholder="Username atau Email" 
          required 
          onChange={(e) => setForm({...form, username: e.target.value})}
        />
        <input 
          type="password" 
          placeholder="Password" 
          required 
          onChange={(e) => setForm({...form, password: e.target.value})}
        />
        <button type="submit" className="btn-primary">Masuk & Mulai</button>
      </form>
    </div>
  );
};

export default Login;