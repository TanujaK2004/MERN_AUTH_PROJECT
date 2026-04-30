import { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function SignUp() {
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', password: '' });
  const [status, setStatus] = useState({ type: '', text: '' });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/signup', formData);
      setStatus({ type: 'success', text: res.data.message });
      setFormData({ firstName: '', lastName: '', email: '', password: '' });
    } catch (err) {
      setStatus({ type: 'error', text: err.response?.data?.message || "Registration failed. Please check your details." });
    }
  };

  return (
    <div className="auth-card">
      <div className="auth-header">
        <h2>Sign Up</h2>
        <p>Join us and get started today</p>
      </div>
      
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="input-row">
          <div className="input-group">
            <label htmlFor="firstName">First Name</label>
            <input type="text" id="firstName" name="firstName" placeholder="John" required value={formData.firstName} onChange={handleChange} />
          </div>
          <div className="input-group">
            <label htmlFor="lastName">Last Name</label>
            <input type="text" id="lastName" name="lastName" placeholder="Doe" required value={formData.lastName} onChange={handleChange} />
          </div>
        </div>

        <div className="input-group">
          <label htmlFor="email">Email Address</label>
          <input type="email" id="email" name="email" placeholder="name@example.com" required value={formData.email} onChange={handleChange} />
        </div>

        <div className="input-group">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" name="password" placeholder="••••••••" required value={formData.password} onChange={handleChange} />
        </div>

        <button type="submit" className="auth-button">Sign Up</button>
      </form>
      
      {status.text && <div className={`message ${status.type}`}>{status.text}</div>}
      
      <div className="auth-footer">
        Already registered? <Link to="/signin" className="auth-link">Sign in here</Link>
      </div>
    </div>
  );
}