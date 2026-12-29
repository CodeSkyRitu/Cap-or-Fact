import { claims, result, type Claim } from '@/data/mock';
const base = process.env.NEXT_PUBLIC_API_URL;
async function request<T>(path: string, fallback: () => T, init?: RequestInit): Promise<T> {
 if (base) { try { const res = await fetch(`${base}${path}`, { ...init, headers: { 'Content-Type':'application/json', ...init?.headers } }); if (res.ok) return await res.json() as T; } catch { /* use mock until API is reachable */ } }
 await new Promise(r => setTimeout(r, 650)); return fallback();
}
export const api = {
 submit: (text: string) => request<{id:string}>('/check', () => { const id = `cf-${Date.now().toString().slice(-6)}`; if (typeof window !== 'undefined') localStorage.setItem(`claim-${id}`, text); return {id}; }, {method:'POST',body:JSON.stringify({claim:text})}),
 getClaim: (id: string) => request('/claims/'+id, () => result),
 trending: () => request<Claim[]>('/trending', () => [...claims].sort((a,b)=>b.checks-a.checks)),
 factChecks: () => request<Claim[]>('/fact-checks', () => claims),
 appeal: (payload: unknown) => request('/appeals', () => ({ok:true}), {method:'POST',body:JSON.stringify(payload)}),
 chat: (message: string) => request<{text:string}>('/chat', () => ({text:`Thanks for asking. I can help check “${message.slice(0,100)}”. For the most reliable answer, share a source or submit the claim for a full review. Always check the publication date and compare with official sources.`}), {method:'POST',body:JSON.stringify({message})}),
};
