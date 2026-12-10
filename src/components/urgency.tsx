import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Product } from '../data/products'
import { useContent } from '../features/content'
export const CODE = 'NYVRA10'
const pad = (n: number) => String(n).padStart(2, '0')
export const clock = (ms: number) => {
 const s = Math.max(0, Math.floor(ms / 1000)), d = Math.floor(s / 86400)
 return (d ? d + ' j ' : '') + pad(Math.floor(s % 86400 / 3600)) + ' h ' + pad(Math.floor(s % 3600 / 60)) + ' min ' + pad(s % 60) + ' s'
}
// Offre réelle : elle s’arrête à la date saisie dans l’admin (« Offre fin »). Sans date, pas de compte à rebours.
export function useOffer() {
 const [{ texts: t }] = useContent()
 const [now, setNow] = useState(Date.now())
 useEffect(() => { const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id) }, [])
 const end = Date.parse((t['Offre fin'] ?? '').trim().replace(' ', 'T'))
 const timed = !Number.isNaN(end)
 return { active: !timed || now < end, left: timed ? end - now : null, text: t['Offre texte'] }
}
export function Offer({ bar = false, className = '' }: { bar?: boolean; className?: string }) {
 const { active, left, text } = useOffer()
 if (!active || !text) return null
 const body = <>{text}{left !== null && <> · fin dans <time className="tabular-nums">{clock(left)}</time></>}</>
 return bar
  ? <Link to="/boutique?f=Promotions" className="plasma block px-3 py-1.5 text-center text-xs font-bold sm:text-sm">{body}</Link>
  : <p className={'deal ' + className}>{body}</p>
}
export function Trust({ className = '' }: { className?: string }) {
 const [{ texts: t }] = useContent()
 return <ul className={'safe ' + className}>{(t['Réassurance liste'] ?? '').split('\n').filter(Boolean).map((x, i) => <li key={i}>{x}</li>)}</ul>
}
// Pastilles calculées sur les vraies données : ancien prix et stock saisis dans l’admin.
export function Badges({ p }: { p: Product }) {
 const [{ texts: t }] = useContent()
 const max = +t['Stock seuil'] || 5, s = p.stock ?? 0, low = s > 0 && s <= max
 const cut = p.was && p.was > p.price ? Math.round((1 - p.price / p.was) * 100) : 0
 if (!cut && !low) return null
 return <div className="flex flex-wrap gap-1">{cut > 0 && <span className="tag">−{cut} %</span>}{low && <span className="tag warn">Plus que {s} en stock</span>}</div>
}
