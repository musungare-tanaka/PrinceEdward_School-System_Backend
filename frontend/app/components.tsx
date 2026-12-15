'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { initials, readSession, type User } from './lib';

const paths = [
  { href: '/admissions', label: 'Admissions', icon: '▤' },
  { href: '/admissions/new', label: 'New application', icon: '+' },
  { href: '/academics', label: 'Subjects & results', icon: '✓' },
  { href: '/users', label: 'Create user', icon: '＋' },
  { href: '/staff', label: 'Staff directory', icon: '♙' },
];
export function Shell({ children, active }: { children: React.ReactNode; active: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => { const session = readSession(); if (!session) router.replace('/login'); else { setUser(session.user); const role=session.user.role; if (pathname.startsWith('/admissions') && !['RECEPTIONIST','HEADMASTER'].includes(role)) router.replace('/academics'); else if (pathname === '/admissions/new' && role !== 'RECEPTIONIST') router.replace('/admissions'); else if (pathname === '/users' && role !== 'ADMIN') router.replace('/academics'); else if (pathname === '/staff' && !['ADMIN','HEADMASTER'].includes(role)) router.replace('/academics'); } }, [router,pathname]);
  function signOut() {
    const session = readSession();
    if (session) void fetch('/api/v1/auth/logout', { method: 'POST', headers: { 'Content-Type':'application/json', Authorization: `Bearer ${session.accessToken}` }, body: JSON.stringify({ refreshToken: session.refreshToken }) });
    localStorage.removeItem('school-session'); router.replace('/login');
  }
  if (!user) return <div className="page-loading"><span className="spinner" /> Loading workspace…</div>;
  return <div className="app-shell">
    <aside className="sidebar">
      <Link className="brand" href={['RECEPTIONIST','HEADMASTER'].includes(user.role)?'/admissions':'/academics'}><span className="brand-mark">PE</span><span><b>Prince Edward</b><small>School office</small></span></Link>
      <div className="nav-caption">WORKSPACE</div>
      <nav>{paths.filter(item => (item.href !== '/users' || user.role === 'ADMIN') && (item.href !== '/staff' || ['ADMIN','HEADMASTER'].includes(user.role)) && (item.href === '/admissions/new' ? user.role === 'RECEPTIONIST' : item.href !== '/admissions' || ['RECEPTIONIST','HEADMASTER'].includes(user.role))).map(item => <Link key={item.href} href={item.href} className={`nav-link ${active === item.href ? 'selected' : ''}`}><span className="nav-icon">{item.icon}</span>{item.label}</Link>)}</nav>
      <div className="sidebar-bottom"><div className="sidebar-help"><div className="help-badge">i</div><div><b>Need a hand?</b><p>Contact your system administrator.</p></div></div></div>
    </aside>
    <div className="main-column">
      <header className="topbar"><div className="breadcrumb">School office <span>/</span> <b>{active === '/admissions/new' ? 'New application' : active === '/academics' ? 'Subjects & results' : active === '/users' ? 'Create user' : active === '/staff' ? 'Staff directory' : 'Admissions'}</b></div><div className="top-user"><div className="avatar">{initials(user)}</div><div className="user-lines"><b>{user.firstName} {user.lastName}</b><small>{user.role.toLowerCase()}</small></div><button className="icon-button" aria-label="Sign out" title="Sign out" onClick={signOut}>↗</button></div></header>
      <main className="main-content">{children}</main>
    </div>
  </div>;
}
