import { StrictMode, Suspense, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import { MotionConfig, motion, AnimatePresence } from 'framer-motion'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Menu, X } from 'lucide-react'
import * as P from './pages'
import { Player, Socials } from './ui'
import { art } from './data/content'
import './index.css'
const nav=[['/','Home'],['/discography','Discography'],['/archive','Music archive'],['/vault','Unreleased vault'],['/visuals','Visuals'],['/videos','Videos'],['/live','Live'],['/about','About'],['/links','Links']]
function App(){
  const {pathname}=useLocation(), [menu,setMenu]=useState(false), [track,setTrack]=useState(null), [loading,setLoading]=useState(true)
  useEffect(()=>{ const i=new Image(); i.onload=i.onerror=()=>setLoading(false); i.src=art('face') },[])
  useEffect(()=>{ if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
    const l=new Lenis(), tick=t=>l.raf(t*1000); l.on('scroll',ScrollTrigger.update); gsap.ticker.add(tick)
    return ()=>{gsap.ticker.remove(tick);l.destroy()} },[pathname])
  useEffect(()=>{ scrollTo(0,0); setMenu(false); document.title=`${nav.find(n=>n[0]===pathname)?.[1]||'Release'} | Rage` },[pathname])
  useEffect(()=>{ const k=e=>e.key==='Escape'&&setMenu(false); addEventListener('keydown',k); return ()=>removeEventListener('keydown',k) },[])
  return <Player.Provider value={setTrack}>
    <AnimatePresence>{loading&&<motion.div exit={{y:'-100%'}} className="fixed inset-0 z-[60] grid place-content-center bg-red text-center"><img src={art('mark')} alt="" className="w-48 mx-auto"/><p className="mt-4">Entering the archive</p></motion.div>}</AnimatePresence>
    <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between p-4 md:px-12 bg-gradient-to-b from-black/80">
      <Link to="/" aria-label="Rage home"><img src={art('logo')} alt="" className="w-24"/></Link>
      <nav className="flex items-center gap-6">{[1,4,7].map(i=><Link key={i} to={nav[i][0]} className="hidden md:block">{nav[i][1]}</Link>)}<button aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></nav></header>
    <AnimatePresence>{menu&&<motion.nav initial={{clipPath:'inset(0 0 100% 0)'}} animate={{clipPath:'inset(0 0 0% 0)'}} exit={{clipPath:'inset(0 0 100% 0)'}} className="fixed inset-0 z-30 overflow-y-auto bg-red px-5 pt-24 pb-10" data-lenis-prevent>
      {nav.map(([to,n])=><Link key={to} to={to} onClick={()=>setMenu(false)} className="block py-1 font-d uppercase text-3xl leading-tight sm:text-4xl md:text-[clamp(2.4rem,7vh,5rem)] hover:translate-x-6 transition">{n}</Link>)}</motion.nav>}</AnimatePresence>
    <motion.main key={pathname} initial={{opacity:0}} animate={{opacity:1}}><Suspense><Routes>
      <Route path="/" element={<P.Home/>}/><Route path="/discography" element={<P.Discography/>}/><Route path="/release/:slug" element={<P.Release/>}/><Route path="/archive" element={<P.Archive/>}/><Route path="/vault" element={<P.Vault/>}/><Route path="/visuals" element={<P.Visuals/>}/><Route path="/videos" element={<P.Videos/>}/><Route path="/live" element={<P.Live/>}/><Route path="/about" element={<P.About/>}/><Route path="/links" element={<P.Links/>}/><Route path="*" element={<P.NotFound/>}/>
    </Routes></Suspense></motion.main>
    <footer className="pad overflow-hidden border-t-8 border-red"><img src={art('logo')} alt="Rage" loading="lazy" className="w-full"/><p className="font-d uppercase text-4xl md:text-7xl my-8">The archive never ends</p><nav className="flex flex-wrap gap-5 mb-8">{nav.slice(1).map(([to,n])=><Link key={to} to={to}>{n}</Link>)}</nav><Socials/><p className="mt-8 text-white/50">© {new Date().getFullYear()} Rage</p></footer>
    {track&&<div className="sticky bottom-0 z-20 flex items-center gap-3 bg-black p-3"><img src={art(track.cover)} alt="" className="w-12"/><span>{track.title}</span><audio key={track.audio} src={track.audio} controls autoPlay className="flex-1 min-w-0"/></div>}
  </Player.Provider>
}
createRoot(document.getElementById('root')).render(<StrictMode><BrowserRouter><MotionConfig reducedMotion="user"><App/></MotionConfig></BrowserRouter></StrictMode>)
