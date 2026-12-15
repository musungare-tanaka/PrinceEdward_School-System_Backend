'use client';
import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { api, type Session } from '../lib';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError('');
    try { const session = await api<Session>('/api/v1/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) }); localStorage.setItem('school-session', JSON.stringify(session)); router.replace('/admissions'); }
    catch (e) { setError(e instanceof Error ? e.message : 'Unable to sign in.'); }
    finally { setBusy(false); }
  }
  return <main className="login-page"><section className="login-brand-panel"><div className="brand brand-light"><span className="brand-mark">PE</span><span><b>Prince Edward</b><small>School office</small></span></div><div className="login-message"><span className="eyebrow">PRINCE EDWARD SCHOOL · HARARE</span><h1>Every student’s<br/>journey starts here.</h1><p>One calm, connected workspace for the people who make a difference every day.</p><div className="login-dots"><i/><i/><i/></div></div><div className="panel-footer">Thoughtful tools for thriving school communities.</div></section>
    <section className="login-form-panel"><form className="login-form" onSubmit={submit}><div className="login-icon">↗</div><div className="eyebrow">WELCOME BACK</div><h2>Sign in to your workspace</h2><p className="muted">Use your staff account to continue.</p>
      {error && <div className="alert error-alert" role="alert">{error}</div>}
      <label className="field-label" htmlFor="username">Username</label><input id="username" className="input" autoComplete="username" value={username} onChange={e=>setUsername(e.target.value)} placeholder="Enter your username" required />
      <div className="password-label"><label className="field-label" htmlFor="password">Password</label></div><div className="password-input-wrap"><input id="password" className="input" type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" required /><button className="password-toggle" type="button" onClick={()=>setShowPassword(value=>!value)} aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword}>{showPassword ? 'Hide' : 'Show'}</button></div>
      <button className="button primary full-button" disabled={busy}>{busy ? <><span className="spinner small-spinner"/> Signing in…</> : 'Sign in'}<span>→</span></button><div className="login-note"><span className="lock">◇</span> Your account is protected with secure sign-in</div>
      </form><div className="login-copyright">© {new Date().getFullYear()} Prince Edward School</div></section>
  </main>;
}
