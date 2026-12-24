/**
 * API client for the NestJS backend.
 * Every call gracefully falls back to bundled seed data when the API is
 * unreachable, so the frontend demo still works on a static deploy.
 */
import { seedArticles, seedIssues, seedManuscripts } from './seed';

export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

async function api(path: string, init?: RequestInit): Promise<any> {
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) },
  });
  if (!res.ok) throw new Error(`API ${res.status}`);
  return res.json();
}

export async function getArticles(): Promise<{ data: any[]; live: boolean }> {
  try { return { data: await api('/articles'), live: true }; }
  catch { return { data: seedArticles, live: false }; }
}
export async function getArticle(id: number): Promise<{ data: any; live: boolean }> {
  try { return { data: await api(`/articles/${id}`), live: true }; }
  catch { return { data: seedArticles.find(a => a.id === id) || seedArticles[0], live: false }; }
}
export async function getIssues(): Promise<{ data: any[]; live: boolean }> {
  try { return { data: await api('/issues'), live: true }; }
  catch { return { data: seedIssues, live: false }; }
}
export async function demoLogin(role: string): Promise<any> {
  try { return await api('/auth/demo-login', { method: 'POST', body: JSON.stringify({ role }) }); }
  catch {
    const users: any = {
      author: { id: 1, name: 'Santosh Saha', email: 'author@demo.journal', role: 'author', affiliation: 'Dept. of Computer Science, SUST' },
      reviewer: { id: 2, name: 'Dr. N. Hasan', email: 'reviewer@demo.journal', role: 'reviewer', affiliation: 'Dept. of Biotechnology, Sample Medical College' },
      editor: { id: 3, name: 'Prof. Dr. A. Rahman', email: 'editor@demo.journal', role: 'editor', affiliation: 'Editor-in-Chief, Journal of Science & Technology' },
    };
    return { user: users[role], token: `demo-token-${role}` };
  }
}
export async function getMySubmissions(): Promise<{ data: any[]; live: boolean }> {
  try { return { data: await api('/submissions'), live: true }; }
  catch { return { data: seedManuscripts.filter(m => m.mine), live: false }; }
}
export async function createSubmission(dto: any): Promise<any> {
  try { return await api('/submissions', { method: 'POST', body: JSON.stringify(dto) }); }
  catch {
    return { id: 'JST-2026-0' + Math.floor(150 + Math.random() * 40), ...dto, date: 'Today', stage: 'Submitted', reviewer: '', mine: true, reviews: [] };
  }
}
export async function getEditorSubmissions(): Promise<{ data: any[]; live: boolean }> {
  try { return { data: await api('/editor/submissions'), live: true }; }
  catch { return { data: seedManuscripts, live: false }; }
}
export async function getEditorStats(): Promise<any> {
  try { return await api('/editor/stats'); }
  catch {
    return { byMonth: [
      { month: 'Jul', value: 9 }, { month: 'Aug', value: 12 }, { month: 'Sep', value: 15 },
      { month: 'Oct', value: 11 }, { month: 'Nov', value: 17 }, { month: 'Dec', value: 21 }] };
  }
}
export const editorSetStage = (id: string, stage: string) =>
  api(`/editor/submissions/${id}/stage`, { method: 'PATCH', body: JSON.stringify({ stage }) }).catch(() => null);
export const editorAssign = (id: string, reviewer: string) =>
  api(`/editor/submissions/${id}/assign-reviewer`, { method: 'POST', body: JSON.stringify({ reviewer }) }).catch(() => null);
export const editorDecision = (id: string, decision: string) =>
  api(`/editor/submissions/${id}/decision`, { method: 'POST', body: JSON.stringify({ decision }) }).catch(() => null);
export const editorPublish = (id: string) =>
  api(`/editor/submissions/${id}/publish`, { method: 'POST', body: '{}' }).catch(() => null);

export async function getReviewerAssignments(): Promise<{ data: any[]; live: boolean }> {
  try { return { data: await api('/reviewer/assignments'), live: true }; }
  catch {
    return { data: seedManuscripts.filter(m => m.reviewer === 'Dr. N. Hasan' || m.inviteStatus === 'invited'), live: false };
  }
}
export const reviewerRespond = (id: string, accept: boolean) =>
  api(`/reviewer/assignments/${id}/respond`, { method: 'POST', body: JSON.stringify({ accept }) }).catch(() => null);
export const reviewerSubmit = (id: string, dto: any) =>
  api(`/reviewer/assignments/${id}/review`, { method: 'POST', body: JSON.stringify(dto) }).catch(() => null);
