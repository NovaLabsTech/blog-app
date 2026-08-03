import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const defaultPassword = import.meta.env.VITE_ADMIN_PASS || 'admin123';
  const showCredentialsHint = import.meta.env.DEV;

  async function handleSubmit(e) {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    setSuccess('');

    const res = login({ username, password });
    if (res.ok) {
      setSuccess('Signed in successfully');
      navigate('/dashboard');
    } else {
      setError(res.error || 'Login failed');
    }

    setIsSubmitting(false);
  }

  return (
    <main className="container auth-page">
      <div className="auth-shell">
        <section className="auth-form-panel">
          <h1>Admin sign in</h1>
          <p className="auth-subtitle">Access the admin dashboard.</p>
          <form className="auth-form" onSubmit={handleSubmit}>
            <label>
              Username
              <input value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" />
            </label>

            <label>
              Password
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
            </label>

            {error && <div className="auth-error">{error}</div>}
            {success && <div className="auth-success">{success}</div>}

            <div className="auth-actions">
              <button type="submit" className="btn" disabled={isSubmitting}>
                {isSubmitting ? 'Signing in...' : 'Sign in'}
              </button>
            </div>
          </form>
        </section>

        <aside className="auth-side-panel">
          <h2>Private access</h2>
          <p>Only authorized users can sign in to the admin dashboard.</p>
        </aside>
      </div>
    </main>
  );
}
