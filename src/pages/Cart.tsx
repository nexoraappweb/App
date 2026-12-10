import { useContent } from '../features/content'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Visual } from '../components/ui'
import { Badges, CODE, Offer, Trust, useOffer } from '../components/urgency'
import { euro } from '../data/products'
import { useCart } from '../features/cart'
export default function Cart() {
 const { lines, setQty, total, clear } = useCart()
 const [step, setStep] = useState(0)
 const [code, setCode] = useState('')
 const [{ texts: t }] = useContent()
 const { active } = useOffer()
 const match = code.trim().toUpperCase() === CODE
 const off = match && active ? total * .1 : 0
 const saved = off + lines.reduce((s, { p, qty }) => s + (p.was && p.was > p.price ? (p.was - p.price) * qty : 0), 0)
 if (!lines.length && step < 3) return <div className="wrap min-h-screen py-16"><h2>{t['Panier vide']}</h2><Link to="/boutique" className="btn">Voir la boutique</Link></div>
 return <div className="wrap min-h-screen !max-w-3xl py-10">
  <ol className="mb-6 grid grid-cols-4 gap-2 text-xs sm:text-sm">{['Panier','Livraison','Paiement','Confirmation'].map((s, i) => <li key={s}><motion.div className="mb-1 h-1 rounded" animate={{ backgroundColor: i <= step ? '#19C8FF' : '#2A2D3A' }} />{s}</li>)}</ol>
  {step === 0 && <AnimatePresence>{lines.map(({ p, qty }) => <motion.div layout key={p.id} exit={{ opacity: 0, x: 80 }} className="card mb-3 flex flex-wrap items-center gap-3">
   <div className="w-16"><Visual hue={p.hue} src={p.images?.[0]} /></div>
   <div className="flex-1"><b>{p.name}</b><Badges p={p} /><p>{euro(p.price * qty)}</p></div>
   <button className="chip" aria-label="Retirer un" onClick={() => setQty(p, qty - 1)}>−</button>{qty}
   <button className="chip" aria-label="Ajouter un" onClick={() => setQty(p, qty + 1)}>+</button>
   <button className="chip" onClick={() => setQty(p, 0)}>Supprimer</button>
  </motion.div>)}</AnimatePresence>}
  {step === 1 && <div className="grid gap-3">{['Nom complet','Adresse','Code postal','Ville'].map(l => <input key={l} className="field" aria-label={l} placeholder={l} />)}</div>}
  {step === 2 && <p className="card">{t['Panier paiement']}</p>}
  {step === 3 ? <div className="card"><h2>{t['Panier confirmation']}</h2><p>Rien n’a été enregistré ni débité.</p></div> : <div className="mt-6 text-right">
   <Trust className="mb-4 text-left" />
   <Offer className="mb-3 text-left" />
   <input className="field" aria-label="Code promo" placeholder="Code : NYVRA10" value={code} onChange={e => setCode(e.target.value)} />
   {active && !match && <button className="chip ml-2" onClick={() => setCode(CODE)}>Appliquer {CODE}</button>}
   {match && !active && <p className="mt-2">{t['Panier offre terminée']}</p>}
   {off > 0 && <p className="mt-2">Remise : −{euro(off)}</p>}
   {saved > 0 && <p className="mt-2 font-bold text-neon">Tu économises {euro(saved)} sur cette commande</p>}
   <p className="my-3 text-2xl font-bold">Total : {euro(total - off)}</p>
   {step > 0 && <button className="chip mr-3" onClick={() => setStep(step - 1)}>Retour</button>}
   <button className="btn" onClick={() => { setStep(step + 1); if (step === 2) clear() }}>{step === 2 ? 'Simuler le paiement' : 'Continuer'}</button>
  </div>}
 </div>
}
