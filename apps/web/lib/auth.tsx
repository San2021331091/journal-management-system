'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { demoLogin } from './api';
import type { DemoUser } from './types';

const Ctx = createContext<{ user: DemoUser | null; login: (role: string) => Promise<DemoUser>; logout: () => void }>({
  user: null, login: async () => null as any, logout: () => {},
});
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(null);
  useEffect(() => {
    try { const u = localStorage.getItem('journal-demo-user'); if (u) setUser(JSON.parse(u)); } catch {}
  }, []);
  const login = async (role: string) => {
    const res = await demoLogin(role);
    setUser(res.user);
    try { localStorage.setItem('journal-demo-user', JSON.stringify(res.user)); localStorage.setItem('journal-demo-token', res.token); } catch {}
    return res.user as DemoUser;
  };
  const logout = () => {
    setUser(null);
    try { localStorage.removeItem('journal-demo-user'); localStorage.removeItem('journal-demo-token'); } catch {}
  };
  return <Ctx.Provider value={{ user, login, logout }}>{children}</Ctx.Provider>;
}

/** Tiny toast helper (stacked, bottom-right). */
export function toast(msg: string, ok = true) {
  if (typeof document === 'undefined') return;
  let box = document.getElementById('toasts');
  if (!box) { box = document.createElement('div'); box.id = 'toasts'; document.body.appendChild(box); }
  const t = document.createElement('div');
  t.className = 'toast' + (ok ? ' ok' : '');
  t.textContent = msg;
  box.appendChild(t);
  requestAnimationFrame(() => t.classList.add('show'));
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 3400);
}
