import { createContext, useContext, useState, type ReactNode } from 'react'
import type { Product } from '../data/products'
type Line = { p: Product; qty: number }
function useStore() {
 const [lines, set] = useState<Line[]>([])
 const find = (l: Line[], p: Product) => l.find(x => x.p.id === p.id)
 const put = (l: Line[], p: Product, qty: number) => qty < 1 ? l.filter(x => x.p.id !== p.id)
  : find(l, p) ? l.map(x => x.p.id === p.id ? { p, qty } : x) : [...l, { p, qty }]
 return {
  lines,
  add: (p: Product) => set(l => put(l, p, (find(l, p)?.qty ?? 0) + 1)),
  setQty: (p: Product, q: number) => set(l => put(l, p, q)),
  clear: () => set([]),
  count: lines.reduce((s, x) => s + x.qty, 0),
  total: lines.reduce((s, x) => s + x.qty * x.p.price, 0),
 }
}
const Ctx = createContext<ReturnType<typeof useStore>>(null!)
export const CartProvider = ({ children }: { children: ReactNode }) => <Ctx.Provider value={useStore()}>{children}</Ctx.Provider>
export const useCart = () => useContext(Ctx)
