
import { useState } from 'react';

import {
  User,
  Mail,
  Lock,
  ListTodo,
  Eye,
  EyeOff,
  ArrowRight
} from 'lucide-react';

import { registerUser } from '../services/authService';
import '../styles/Auth.css';

function Register({ onLogin, onRegister }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError('');

    if (!name.trim() || !email.trim() || !password) {
      setError('Please fill in all fields.');
      return;
    }

    if (password.length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }

    setLoading(true);

    try {
      const data = await registerUser({
        name: name.trim(),
        email: email.trim(),
        password
      });

      onLogin(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Registration failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        {/* Brand */}
        <div className="auth-brand">
          <div className="auth-brand-icon">
            <ListTodo size={27} aria-hidden="true" />
          </div>

          <span>TaskFlow</span>
        </div>

        {/* Heading */}
        <div className="auth-heading">
          <h1>Create an account</h1>
          <p>Join TaskFlow and organize your work efficiently.</p>
        </div>

        {/* Registration Form */}
        <form className="auth-form" onSubmit={handleSubmit}>

          {/* Full Name */}
          <div className="auth-field">
            <label htmlFor="name">
              Full name
            </label>

            <div className="auth-input">
              <User size={18} aria-hidden="true" />

              <input
                id="name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
                required
                disabled={loading}
              />
            </div>
          </div>

          {/* Email */}
          <div className="auth-field">
            <label htmlFor="email">
              Email address
            </label>

            <div className="auth-input">
              <Mail size={18} aria-hidden="true" />

              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
                disabled={loading}
              />
            </div>
          </div>

          {/* Password */}
          <div className="auth-field">
            <label htmlFor="password">
              Password
            </label>

            <div className="auth-input">
              <Lock size={18} aria-hidden="true" />

              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Create a password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="new-password"
                required
                disabled={loading}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(current => !current)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                disabled={loading}
              >
                {showPassword ? (
                  <EyeOff size={18} aria-hidden="true" />
                ) : (
                  <Eye size={18} aria-hidden="true" />
                )}
              </button>
            </div>

            <span className="auth-hint">
              Use at least 8 characters.
            </span>
          </div>

          {/* Error */}
          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          {/* Submit */}
          <button
            className="auth-submit"
            type="submit"
            disabled={loading}
          >
            {loading ? (
              'Creating account...'
            ) : (
              <>
                Create Account
                <ArrowRight size={18} aria-hidden="true" />
              </>
            )}
          </button>

        </form>

        {/* Login Link */}
        <p className="auth-switch">
          Already have an account?{' '}

          <button
            type="button"
            onClick={onLogin}
            disabled={loading}
          >
            Login
          </button>
        </p>

        {/* Footer */}
        <div className="auth-footer">
          Secure task management with TaskFlow.
        </div>

      </div>
    </div>
  );
}

export default Register;
