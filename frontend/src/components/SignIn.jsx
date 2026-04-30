import { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
export default function SignIn() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/signin', formData);
      setStatus({ type: 'success', text: res.data.message });
    } catch (err) {
      setStatus({ type: 'error', text: err.response?.data?.message || "Invalid credentials." });
    }
  };
  return (
    <div className="auth-card">
      <div className="auth-header">
        <h2>Sign In</h2>
        <p>Log in to access your account</p>
      </div>
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="email">Email Address</label>
          <input type="email" id="email" name="email" placeholder="name@example.com" required value={formData.email} onChange={handleChange} />
        </div>
        <div className="input-group">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" name="password" placeholder="••••••••" required value={formData.password} onChange={handleChange} />
        </div>
        <button type="submit" className="auth-button">Sign In</button>
      </form> 
      {status.text && <div className={`message ${status.type}`}>{status.text}</div>}
      <div className="auth-footer">
        Don't have an account yet? <Link to="/signup" className="auth-link">Create one</Link>
      </div>
    </div>
  );
}