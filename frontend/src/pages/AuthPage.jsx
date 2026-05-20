import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (mode === 'register') {
        await authService.register({ name, email, password });
      } else {
        await authService.login({ email, password });
      }
      navigate('/saved');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || 'Unable to authenticate.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
      <div>
        <p className="text-sm uppercase tracking-[0.25em] text-slate-500">User account</p>
        <h2 className="mt-2 text-3xl font-semibold text-slate-900">{mode === 'register' ? 'Create an account' : 'Login to your account'}</h2>
        <p className="mt-2 text-sm text-slate-600">Save drafts and access your projects securely.</p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        {mode === 'register' && (
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
              placeholder="Your full name"
              required
            />
          </div>
        )}

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
            placeholder="you@example.com"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
            placeholder="Enter a secure password"
            required
          />
        </div>

        {error && <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex h-12 items-center justify-center rounded-2xl bg-slate-900 px-6 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? 'Processing...' : mode === 'register' ? 'Register' : 'Login'}
        </button>
      </form>

      <div className="text-sm text-slate-600">
        {mode === 'register' ? (
          <p>
            Already have an account?{' '}
            <button type="button" className="font-semibold text-slate-900 underline" onClick={() => setMode('login')}>
              Login
            </button>
          </p>
        ) : (
          <p>
            New here?{' '}
            <button type="button" className="font-semibold text-slate-900 underline" onClick={() => setMode('register')}>
              Register
            </button>
          </p>
        )}
      </div>
    </div>
  );
}

export default AuthPage;
