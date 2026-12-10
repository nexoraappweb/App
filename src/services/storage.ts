// Stockage local au navigateur. Phase 2 : remplacer par Supabase.
async function run<T>(mode: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest<T>) {
 const db = await new Promise<IDBDatabase>((ok, ko) => {
  const r = indexedDB.open('nyvra', 1)
  r.onupgradeneeded = () => r.result.createObjectStore('kv')
  r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error)
 })
 return new Promise<T>((ok, ko) => {
  const t = db.transaction('kv', mode), r = f(t.objectStore('kv'))
  t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => ko(t.error)
 })
}
export const storage = {
 get: () => run('readonly', s => s.get('content')),
 set: (v: unknown) => run('readwrite', s => s.put(v, 'content')),
 clear: () => run('readwrite', s => s.delete('content')),
}
