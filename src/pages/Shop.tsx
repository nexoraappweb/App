import { useContent } from '../features/content'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Grid } from '../components/ui'
import { useCatalog } from '../services/catalog'
export default function Shop() {
 const all = useCatalog()
 const [{ texts: t }] = useContent()
 const [params, setParams] = useSearchParams()
 const f = params.get('f') ?? 'Tout'
 const [q, setQ] = useState('')
 const [sort, setSort] = useState('')
 const cats = [...new Set(['Tout','Consoles','Accessoires','Bundles','Promotions', ...all.map(p => p.cat)])]
 const list = all.filter(p => (f === 'Tout' || p.family === f || p.cat === f || (f === 'Promotions' && !!p.was)) && p.name.toLowerCase().includes(q.toLowerCase()))
 if (sort) list.sort((a, b) => sort === 'up' ? a.price - b.price : b.price - a.price)
 return <div className="wrap min-h-screen py-10">
  <h2>{t['Boutique titre']}</h2>
  <div className="mb-4 flex flex-wrap gap-3">
   <input className="field flex-1" aria-label="Rechercher" placeholder="Rechercher" value={q} onChange={e => setQ(e.target.value)} />
   <select className="field" aria-label="Trier" value={sort} onChange={e => setSort(e.target.value)}><option value="">Pertinence</option><option value="up">Prix croissant</option><option value="down">Prix décroissant</option></select>
  </div>
  <div className="mb-6 flex gap-2 overflow-x-auto">{cats.map(c => <button key={c} onClick={() => setParams({ f: c })} className={c === f ? 'chip btn' : 'chip'}>{c}</button>)}</div>
  {list.length ? <Grid items={list} /> : <p>Aucun produit. Essaie une autre recherche.</p>}
 </div>
}
