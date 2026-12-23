
import { useState } from 'react';

import {
  Mail,
  Lock,
  ListTodo,
  Eye,
  EyeOff,
  ArrowRight
} from 'lucide-react';

import { loginUser } from '../services/authService';
import '../styles/Auth.css';

function Login({ onRegister, onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError('');

    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }

    setLoading(true);

    try {
      const data = await loginUser({
        email: email.trim(),
        password
      });

      onLogin(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Unable to connect to the server. Please try again.'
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
          <h1>Welcome back!</h1>
          <p>Sign in to continue managing your tasks.</p>
        </div>

        {/* Login Form */}
        <form className="auth-form" onSubmit={handleSubmit}>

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
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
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
              'Signing in...'
            ) : (
              <>
                Sign In
                <ArrowRight size={18} aria-hidden="true" />
              </>
            )}
          </button>

        </form>

        {/* Register Link */}
        <p className="auth-switch">
          Don't have an account?{' '}

          <button
            type="button"
            onClick={onRegister}
            disabled={loading}
          >
            Create an account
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

export default Login;
