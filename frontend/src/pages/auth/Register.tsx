import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthShell from '../../components/AuthShell';
import { countries } from '../../data/countries';
import { API_BASE_URL, apiFetch } from '../../lib/api';
import { notify } from '../../lib/notify';
import { trackEvent } from '../../utils/analytics';

const empty = { firstName: '', lastName: '', country: '', email: '', password: '', confirmPassword: '' };

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const field = (name: keyof typeof empty) => ({
    id: name, name, value: form[name], className: 'field', required: true,
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => { setError(''); setForm({ ...form, [name]: event.target.value }); },
  });

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (form.password !== form.confirmPassword) { setError('The two passwords do not match.'); return; }
    setLoading(true);
    setError('');
    const { firstName, lastName, country, email, password } = form;
    const post = (path: string, body: object) => apiFetch(`${API_BASE_URL}${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    try {
      await post('/users', { firstName, lastName, country, email, password });
      trackEvent('sign_up', { method: 'email' });
      const session = await (await post('/auth/login', { email, password })).json();
      localStorage.setItem('token', session.token);
      localStorage.setItem('user', JSON.stringify(session.user));
      notify('Your account is ready.', 'success');
      navigate('/profile');
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : 'Your account was not created. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell title="Create your account" intro="Keep your guest details and past stays in one place.">
      <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
        <div><label htmlFor="firstName" className="label">First name</label><input {...field('firstName')} type="text" autoComplete="given-name" maxLength={80} /></div>
        <div><label htmlFor="lastName" className="label">Last name</label><input {...field('lastName')} type="text" autoComplete="family-name" maxLength={80} /></div>
        <div className="sm:col-span-2"><label htmlFor="country" className="label">Country</label><input {...field('country')} type="text" list="countries" autoComplete="country-name" maxLength={80} /><datalist id="countries">{countries.map((country) => <option key={country} value={country} />)}</datalist></div>
        <div className="sm:col-span-2"><label htmlFor="email" className="label">Email</label><input {...field('email')} type="email" autoComplete="email" maxLength={254} /></div>
        <div className="sm:col-span-2"><label htmlFor="password" className="label">Password (at least 12 characters)</label><input {...field('password')} type="password" autoComplete="new-password" minLength={12} maxLength={72} /></div>
        <div className="sm:col-span-2"><label htmlFor="confirmPassword" className="label">Repeat the password</label><input {...field('confirmPassword')} type="password" autoComplete="new-password" minLength={12} maxLength={72} /></div>
        {error && <p role="alert" className="text-red-700 sm:col-span-2">{error}</p>}
        <button disabled={loading} className="btn-dark sm:col-span-2">{loading ? 'Creating account…' : 'Create account'}</button>
      </form>
      <p className="mt-6 text-stone-650">Already have an account? <Link to="/login" className="link">Sign in</Link></p>
    </AuthShell>
  );
}
