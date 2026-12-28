import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import AuthShell from '../../components/AuthShell';
import { API_BASE_URL, apiFetch } from '../../lib/api';
import { clearResetToken, readResetToken } from '../../lib/resetToken';

export default function PasswordRecovery() {
  const reset = useLocation().pathname === '/reset-password';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (reset && password !== confirm) { setMessage('The two passwords do not match.'); return; }
    setBusy(true);
    setMessage('');
    try {
      const response = await apiFetch(`${API_BASE_URL}/auth/${reset ? 'reset-password' : 'forgot-password'}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(reset ? { token: readResetToken(), password } : { email }),
      });
      setMessage((await response.json()).message);
      if (reset) clearResetToken();
      setPassword('');
      setConfirm('');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthShell title={reset ? 'Choose a new password' : 'Reset your password'} intro={reset ? 'Use at least 12 characters.' : 'Enter your account email and we will send you a link.'}>
      <form onSubmit={submit} className="grid gap-5">
        {reset ? <>
          <div><label htmlFor="password" className="label">New password</label><input id="password" className="field" type="password" autoComplete="new-password" minLength={12} maxLength={72} required value={password} onChange={(e) => setPassword(e.target.value)} /></div>
          <div><label htmlFor="confirm" className="label">Repeat the password</label><input id="confirm" className="field" type="password" autoComplete="new-password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} /></div>
        </> : <div><label htmlFor="email" className="label">Email</label><input id="email" className="field" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></div>}
        {message && <p role="status">{message}</p>}
        <button disabled={busy} className="btn-dark">{busy ? 'Please wait…' : reset ? 'Update password' : 'Send reset link'}</button>
      </form>
      <Link className="link mt-6 inline-block" to="/login">Back to sign in</Link>
    </AuthShell>
  );
}
