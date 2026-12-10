import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { defaults, type Content } from '../data/content'
import { storage } from '../services/storage'
type Update = (f: (c: Content) => Partial<Content>) => void
const Ctx = createContext<[Content, Update]>(null!)
export function ContentProvider({ children }: { children: ReactNode }) {
 const [c, set] = useState<Content | null>(null)
 const dirty = useRef(false)
 useEffect(() => { (async () => {
  const file = await fetch('./content.json').then(r => r.json()).catch(() => ({}))
  const local = await storage.get().catch(() => undefined)
  set({ texts: { ...defaults.texts, ...file.texts, ...local?.texts }, images: local?.images ?? file.images ?? {}, products: local?.products ?? file.products ?? defaults.products })
 })() }, [])
 useEffect(() => {
  if (!c || !dirty.current) return
  const id = setTimeout(() => storage.set(c).catch(() => alert('Enregistrement local impossible.')), 400)
  return () => clearTimeout(id)
 }, [c])
 const update: Update = f => { dirty.current = true; set(o => ({ ...o!, ...f(o!) })) }
 return c && <Ctx.Provider value={[c, update]}>{children}</Ctx.Provider>
}
export const useContent = () => useContext(Ctx)
