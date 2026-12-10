import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import type { CSSProperties } from 'react'
import { euro, type Product } from '../data/products'
import { useCart } from '../features/cart'
import { Badges } from './urgency'
export const Logo = () => (
 <Link to="/" aria-label="NYVRA, accueil" className="flex items-center gap-2">
  <motion.img src="./favicon.svg" alt="" className="h-9 w-9" whileHover={{ rotateY: 360 }} transition={{ duration: .8 }} />
  <svg viewBox="-6 -4 328 68" className="w-24"><path fill="none" stroke="currentColor" strokeWidth="10" strokeLinejoin="bevel" d="M5 55V5L49 55V5M71 5L93 30L115 5M93 30V55M135 5L157 53L179 5M201 55V5H228C250 5 250 33 228 33H201M224 33L245 55M263 55L287 7L311 55"/><circle cx="287" cy="46" r="6" fill="#19C8FF"/></svg>
 </Link>
)
// Forme originale de démonstration, à remplacer par des photos autorisées.
export const Visual = ({ hue, src }: { hue: number; src?: string }) => (
 <div className="stage" style={{ '--h': hue } as CSSProperties} role="img" aria-label="Visuel de démonstration">
  <div className="ring" />{src ? <img src={src} alt="" draggable={false} className="shot" /> : <div className="slab"><img src="./favicon.svg" alt="" className="w-1/2" /></div>}
 </div>
)
export function Grid({ items }: { items: Product[] }) {
 const { add } = useCart()
 return <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-6">
  {items.map(p => <motion.article layout key={p.id} className="card flex flex-col justify-between gap-2" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -8, rotateX: 4 }}>
   <Link to={'/produit/' + p.id}><Visual hue={p.hue} src={p.images?.[0]} /><h3 className="font-bold">{p.name}</h3></Link>
   <Badges p={p} />
   <p>{euro(p.price)} {p.was && <s className="opacity-60">{euro(p.was)}</s>}</p>
   <motion.button whileTap={{ scale: .92 }} onClick={() => add(p)} className="btn">Ajouter</motion.button>
  </motion.article>)}
 </div>
}
