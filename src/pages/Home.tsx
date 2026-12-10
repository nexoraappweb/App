import { useContent } from '../features/content'
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Grid, Visual } from '../components/ui'
import { Trust } from '../components/urgency'
import { useCatalog } from '../services/catalog'
let seen = false
const S = ({ k, tone = '', children }: { k: string; tone?: string; children: ReactNode }) => {
 const [{ texts, images }] = useContent()
 return <section className={'sec ' + tone}><div className="wrap">
  <motion.h2 initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>{texts[k + ' titre']}</motion.h2>
  {images[k] && <img src={images[k]} alt="" className="mx-auto mb-8 max-h-96 max-w-full rounded-3xl" />}{children}
 </div></section>
}
const Tiles = ({ k }: { k: string }) => {
 const [{ texts }] = useContent()
 return <div className="grid gap-4 md:grid-cols-3">{texts[k + ' liste'].split('\n').filter(Boolean).map((x, i) => <motion.p key={i} className="card text-lg" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .15 }}>{x}</motion.p>)}</div>
}
export default function Home() {
 const all = useCatalog()
 const [{ texts: t, images }] = useContent()
 const [intro, setIntro] = useState(!seen)
 const [sent, setSent] = useState(false)
 useEffect(() => { seen = true; const t = setTimeout(() => setIntro(false), 1500); return () => clearTimeout(t) }, [])
 const mx = useMotionValue(0), my = useMotionValue(0)
 const ry = useSpring(useTransform(mx, [-.5, .5], [-28, 28]))
 const rx = useSpring(useTransform(my, [-.5, .5], [16, -16]))
 const { scrollY } = useScroll()
 const drift = useTransform(scrollY, [0, 700], [0, 160])
 const by = (family: string) => all.filter(p => p.family === family)
 return <>
  <AnimatePresence>{intro && <motion.div exit={{ opacity: 0 }} className="fixed inset-0 z-50 grid place-items-center bg-abyss">
   <svg viewBox="0 0 100 100" className="w-40"><motion.path d="M20 85V15L80 85V15" fill="none" stroke="#19C8FF" strokeWidth="9" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2 }} /></svg>
  </motion.div>}</AnimatePresence>
  <section className="hero" onPointerMove={e => { mx.set(e.clientX / innerWidth - .5); my.set(e.clientY / innerHeight - .5) }}>
   {Array.from({ length: 24 }, (_, i) => <i key={i} className="spark" style={{ left: (i * 41) % 100 + '%', top: (i * 67) % 100 + '%', animationDelay: -i / 3 + 's' }} />)}
   <div className="wrap grid items-center gap-6 md:grid-cols-[1.2fr_1fr]">
    <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: intro ? 1.3 : 0, duration: .9 }}>
     <h1>{t['Hero titre']}</h1>
     <p className="my-6 max-w-md text-lg">{t['Hero texte']}</p>
     <Link to="/boutique" className="btn text-lg">{t['Hero bouton']}</Link>
     <Trust className="mt-8 max-w-md" />
    </motion.div>
    <motion.div style={{ y: drift }}><motion.div style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}><Visual hue={262} src={images.Hero} /></motion.div></motion.div>
   </div>
  </section>
  <S k="Ventes" tone="light"><Grid items={all.filter(p => p.best)} /></S>
  <S k="Consoles" tone="blue"><Grid items={by('Consoles')} /></S>
  <S k="Accessoires" tone="violet"><Grid items={by('Accessoires')} /></S>
  <S k="Bundles"><Grid items={by('Bundles')} /></S>
  <S k="Offres" tone="plasma"><Grid items={all.filter(p => p.was)} /></S>
  <S k="Pourquoi" tone="light"><Tiles k="Pourquoi" /></S>
  <S k="Engagements" tone="blue"><Tiles k="Engagements" /></S>
  <S k="Avis"><Tiles k="Avis" /></S>
  <S k="FAQ" tone="light">{t['FAQ liste'].split('\n').filter(Boolean).map((l, i) => { const [q, a] = l.split('|'); return <details key={i} className="card mb-3"><summary className="cursor-pointer font-bold">{q}</summary><p>{a}</p></details> })}</S>
  <S k="Newsletter" tone="violet">{sent ? <p>Démonstration : aucune adresse n’est enregistrée.</p> :
   <form onSubmit={e => { e.preventDefault(); setSent(true) }} className="flex flex-wrap gap-3"><input type="email" required aria-label="E-mail" placeholder="Ton e-mail" className="field" /><button className="btn">{t['Newsletter bouton']}</button></form>}</S>
 </>
}
