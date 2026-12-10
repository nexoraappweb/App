import { useState } from 'react'
import { slots } from '../data/content'
import type { Product } from '../data/products'
import { useContent } from '../features/content'
import { prepare } from '../services/image'
import { storage } from '../services/storage'
const fields = [['name','Nom','text'],['price','Prix (€)','number'],['was','Ancien prix (promo)','number'],['stock','Stock (démo)','number'],['variants','Variantes (séparées par des virgules)','text'],['desc','Description','area'],['specs','Caractéristiques','area'],['box','Contenu de la boîte','area']] as const
const cats = ['PlayStation 5 Standard','PlayStation 5 Slim','PlayStation 5 Digital Edition','PlayStation 5 Pro','Manettes DualSense','Casques','Accessoires','Bundles']
export default function Admin() {
 const [c, update] = useContent()
 const [tab, setTab] = useState('Produits')
 const [cut, setCut] = useState(true)
 const [tol, setTol] = useState(18)
 const set = (id: string, patch: (p: Product) => Partial<Product>) => update(c => ({ products: c.products.map(p => p.id === id ? { ...p, ...patch(p) } : p) }))
 const read = (list: FileList | null, remove: boolean) => Promise.all(Array.from(list ?? []).map(f => prepare(f, remove, tol))).catch(() => { alert('Image illisible.'); return [] as string[] })
 const download = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(c)])); a.download = 'content.json'; a.click() }
 return <div className="wrap min-h-screen py-8">
  <h2>Administration</h2>
  <p className="mb-4">Les modifications restent dans ce navigateur.</p>
  <div className="mb-6 flex flex-wrap gap-2">
   {['Produits','Textes','Images'].map(x => <button key={x} className={x === tab ? 'chip btn' : 'chip'} onClick={() => setTab(x)}>{x}</button>)}
   <button className="chip" onClick={download}>Exporter content.json</button>
   <button className="chip" onClick={() => { if (confirm('Effacer toutes tes modifications ?')) storage.clear().then(() => location.reload()) }}>Réinitialiser</button>
  </div>
  {tab === 'Textes' && Object.entries(c.texts).map(([k, v]) => <label key={k} className="card mb-3 grid gap-2"><b>{k}</b>
   <textarea className="field" rows={v.split('\n').length + (v.length > 60 ? 1 : 0)} value={v} onChange={e => { const text = e.target.value; update(c => ({ texts: { ...c.texts, [k]: text } })) }} /></label>)}
  {tab === 'Images' && slots.map(k => <div key={k} className="card mb-3 flex flex-wrap items-center gap-3"><b className="w-32">{k}</b>
   {c.images[k] && <img src={c.images[k]} alt="" className="checker h-20" />}
   <input type="file" accept="image/*" aria-label={'Image ' + k} onChange={async e => { const [src] = await read(e.target.files, false); if (src) update(c => ({ images: { ...c.images, [k]: src } })) }} />
   {c.images[k] && <button className="chip" onClick={() => update(c => { const { [k]: _, ...images } = c.images; return { images } })}>Retirer</button>}
  </div>)}
  {tab === 'Produits' && <>
   <div className="card mb-3 flex flex-wrap items-center gap-4">
    <label><input type="checkbox" checked={cut} onChange={e => setCut(e.target.checked)} /> Retirer le fond blanc à l’import</label>
    <label className="flex items-center gap-2">Tolérance <input type="range" min={4} max={60} value={tol} onChange={e => setTol(+e.target.value)} /></label>
    <button className="btn" onClick={() => update(c => ({ products: [{ id: 'p' + Date.now(), name: 'Nouveau produit', cat: 'Accessoires', family: 'Accessoires', price: 0, hue: 250, stock: 0, images: [] }, ...c.products] }))}>Ajouter un produit</button>
   </div>
   {c.products.map(p => <details key={p.id} className="card mb-3"><summary className="cursor-pointer font-bold">{p.name}</summary>
    <div className="my-3 grid gap-3 md:grid-cols-2">
     {fields.map(([k, label, type]) => <label key={k} className="grid gap-1">{label}
      {type === 'area' ? <textarea className="field" value={p[k] ?? ''} onChange={e => { const v = e.target.value; set(p.id, () => ({ [k]: v })) }} />
      : <input className="field" type={type} min={0} value={p[k] ?? ''} onChange={e => { const v = e.target.value; set(p.id, () => ({ [k]: type !== 'number' ? v : v ? +v : k === 'was' ? undefined : 0 }) as Partial<Product>) }} />}
     </label>)}
     <label className="grid gap-1">Catégorie<select className="field" value={p.cat} onChange={e => { const cat = e.target.value; set(p.id, () => ({ cat, family: cat.startsWith('PlayStation') ? 'Consoles' : cat === 'Bundles' ? 'Bundles' : 'Accessoires' })) }}>{cats.map(x => <option key={x}>{x}</option>)}</select></label>
     <label><input type="checkbox" checked={!!p.best} onChange={e => { const best = e.target.checked; set(p.id, () => ({ best })) }} /> Meilleure vente</label>
    </div>
    <label className="grid gap-1">Photos du produit<input type="file" multiple accept="image/*" onChange={async e => { const added = await read(e.target.files, cut); set(p.id, p => ({ images: [...(p.images ?? []), ...added] })) }} /></label>
    <div className="my-3 flex flex-wrap gap-3">{p.images?.map((src, i) => <div key={i} className="grid gap-1"><img src={src} alt="" className="checker h-28 w-28 object-contain" /><button className="chip" onClick={() => set(p.id, p => ({ images: p.images!.filter((_, j) => j !== i) }))}>Retirer</button></div>)}</div>
    <button className="chip" onClick={() => { if (confirm('Supprimer ' + p.name + ' ?')) update(c => ({ products: c.products.filter(x => x.id !== p.id) })) }}>Supprimer le produit</button>
   </details>)}
  </>}
 </div>
}
