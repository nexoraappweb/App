import { useContent } from '../features/content'
import { useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { Logo } from '../components/ui'
import { Offer } from '../components/urgency'
import { useCart } from '../features/cart'
import Home from '../pages/Home'
import Shop from '../pages/Shop'
import ProductPage from '../pages/Product'
import Admin from '../admin/Admin'
import Cart from '../pages/Cart'
const nav = ['/boutique','/boutique?f=Consoles','/boutique?f=Accessoires','/boutique?f=Promotions','/boutique','/compte']
export default function App() {
 const [open, setOpen] = useState(false)
 const { count } = useCart()
 const { pathname } = useLocation()
 const [{ texts: t }] = useContent()
 const links = nav.map((to, i) => <Link key={i} to={to} onClick={() => setOpen(false)} className="py-2 hover:text-neon">{t['Menu liste'].split('\n')[i]}</Link>)
 return <MotionConfig reducedMotion="user">
  <div className="sticky top-0 z-40"><Offer bar /><header className="flex h-16 items-center justify-between bg-abyss/75 px-4 backdrop-blur-xl">
   <Logo />
   <nav className="hidden gap-6 lg:flex">{links}</nav>
   <div className="flex gap-2">
    <Link to="/panier" className="btn">Panier <motion.b key={count} initial={{ scale: 2 }} animate={{ scale: 1 }} className="inline-block">{count}</motion.b></Link>
    <button className="chip lg:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
   </div>
  </header>
  <AnimatePresence>{open && <motion.nav initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="absolute inset-x-0 top-full flex flex-col overflow-hidden bg-deep px-6 text-xl lg:hidden">{links}</motion.nav>}</AnimatePresence></div>
  <motion.main key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
   <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/boutique" element={<Shop />} />
    <Route path="/produit/:id" element={<ProductPage />} />
    <Route path="/admin" element={<Admin />} />
    <Route path="/panier" element={<Cart />} />
    <Route path="*" element={<p className="wrap py-20">Cet espace arrive dans la prochaine version.</p>} />
   </Routes>
  </motion.main>
  <footer className="px-4 py-10 text-center text-sm opacity-75">{t['Pied de page']} <Link to="/admin" className="underline">Administration</Link></footer>
 </MotionConfig>
}
