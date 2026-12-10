import { useContent } from '../features/content'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useParams } from 'react-router-dom'
import { Grid, Visual } from '../components/ui'
import { Badges, Offer, Trust } from '../components/urgency'
import { euro } from '../data/products'
import { useCart } from '../features/cart'
import { useCatalog } from '../services/catalog'
export default function ProductPage() {
 const all = useCatalog()
 const [{ texts: t }] = useContent()
 const { id } = useParams()
 const { add } = useCart()
 const [view, setView] = useState(0)
 const [zoom, setZoom] = useState(false)
 const [variant, setVariant] = useState('Lumière')
 const p = all.find(x => x.id === id)
 if (!p) return <p className="wrap min-h-screen py-10">Produit introuvable.</p>
 const shots: (string | undefined)[] = p.images?.length ? p.images : [undefined, undefined, undefined]
 const info = [['Description', p.desc || t['Fiche description']], ['Caractéristiques techniques', p.specs || t['Fiche à compléter']], ['Contenu de la boîte', p.box || t['Fiche à compléter']], ['Garantie', t['Fiche garantie']]]
 return <div className="wrap py-10">
  <div className="grid gap-8 md:grid-cols-[1.3fr_1fr]">
   <div>
    <motion.div className="card cursor-zoom-in overflow-hidden" drag="x" dragConstraints={{ left: 0, right: 0 }} onDragEnd={(_, i) => { if (Math.abs(i.offset.x) > 50) setView((view + (i.offset.x < 0 ? 1 : shots.length - 1)) % shots.length) }} onTap={() => setZoom(!zoom)}>
     <motion.div animate={{ scale: zoom ? 1.8 : 1 }}><Visual hue={p.hue + view * 35} src={shots[view]} /></motion.div>
    </motion.div>
    <div className="mt-3 grid grid-cols-3 gap-3">{shots.map((src, i) => <button key={i} aria-label={'Vue ' + (i + 1)} className={'card ' + (i === view ? 'ring-2 ring-neon' : '')} onClick={() => setView(i)}><Visual hue={p.hue + i * 35} src={src} /></button>)}</div>
   </div>
   <div>
    <h2>{p.name}</h2>
    <p className="text-3xl font-bold">{euro(p.price)} {p.was && <s className="text-lg opacity-60">{euro(p.was)}</s>}</p>
    <Badges p={p} />
    {p.was && p.was > p.price ? <p className="mt-2 font-bold text-neon">Tu économises {euro(p.was - p.price)}</p> : null}
    <p className="my-3">{p.was ? 'Promotion de démonstration. ' : ''}{p.stock === 0 ? 'Rupture' : 'En stock'} (démonstration).</p>
    <div className="mb-4 flex flex-wrap gap-2">{(p.variants || 'Lumière,Abysse,Ultraviolet').split(',').map(v => <button key={v} className={v === variant ? 'chip btn' : 'chip'} onClick={() => setVariant(v)}>{v}</button>)}</div>
    <Offer className="mb-3" />
    <button className="btn mb-4 w-full text-lg" onClick={() => add(p)}>Ajouter au panier</button>
    <Trust className="mb-4" />
    {info.map(([t, d]) => <details key={t} className="card mb-3"><summary className="cursor-pointer font-bold">{t}</summary><p>{d}</p></details>)}
   </div>
  </div>
  <h2 className="mt-16">À associer</h2>
  <Grid items={all.filter(x => x.family !== p.family).slice(0, 4)} />
 </div>
}
