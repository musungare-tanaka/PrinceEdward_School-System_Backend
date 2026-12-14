'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { initials, readSession, type User } from './lib';

const paths = [
  { href: '/admissions', label: 'Admissions', icon: '▤' },
  { href: '/admissions/new', label: 'New application', icon: '+' },
];
export function Shell({ children, active }: { children: React.ReactNode; active: string }) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => { const session = readSession(); if (!session) router.replace('/login'); else setUser(session.user); }, [router]);
  function signOut() {
    const session = readSession();
    if (session) void fetch('/api/v1/auth/logout', { method: 'POST', headers: { 'Content-Type':'application/json', Authorization: `Bearer ${session.accessToken}` }, body: JSON.stringify({ refreshToken: session.refreshToken }) });
    localStorage.removeItem('school-session'); router.replace('/login');
  }
  if (!user) return <div className="page-loading"><span className="spinner" /> Loading workspace…</div>;
  return <div className="app-shell">
    <aside className="sidebar">
      <Link className="brand" href="/admissions"><span className="brand-mark">PE</span><span><b>Prince Edward</b><small>School office</small></span></Link>
      <div className="nav-caption">WORKSPACE</div>
      <nav>{paths.map(item => <Link key={item.href} href={item.href} className={`nav-link ${active === item.href ? 'selected' : ''}`}><span className="nav-icon">{item.icon}</span>{item.label}</Link>)}</nav>
      <div className="sidebar-bottom"><div className="sidebar-help"><div className="help-badge">i</div><div><b>Need a hand?</b><p>Contact your system administrator.</p></div></div></div>
    </aside>
    <div className="main-column">
      <header className="topbar"><div className="breadcrumb">School office <span>/</span> <b>{active === '/admissions/new' ? 'New application' : 'Admissions'}</b></div><div className="top-user"><div className="avatar">{initials(user)}</div><div className="user-lines"><b>{user.firstName} {user.lastName}</b><small>{user.role.toLowerCase()}</small></div><button className="icon-button" aria-label="Sign out" title="Sign out" onClick={signOut}>↗</button></div></header>
      <main className="main-content">{children}</main>
    </div>
  </div>;
}
