'use client'

import Image from 'next/image'
import { useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft, ArrowRight, ArrowUpRight, CalendarCheck, Camera, ChevronRight,
  Code2, Coins, Images, MapPin, Sun, X,
} from 'lucide-react'
import { SiInstagram, SiWhatsapp } from 'react-icons/si'
import { mapsLink, siteConfig, whatsappLink } from '@/lib/site-config'

const logoUrl = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logorecantodosol-lNkcIdqBlymruVbgTGQDhya52oEn3e.jpg'

function BrandHeader() {
  const reduceMotion = useReducedMotion()
  const entrance = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.35 } },
  }

  return (
    <motion.header className="brand-header" initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.055 } } }}>
      <motion.div className="logo-frame" variants={entrance}>
        <Image src={logoUrl} alt="Logo Recanto do Sol: pôr do sol, coqueiro, piscina e lazer" width={240} height={240} priority className="brand-logo" unoptimized />
      </motion.div>
      <motion.div className="brand-title" variants={entrance}>
        <h1>{siteConfig.name}</h1>
      </motion.div>
      <motion.p className="brand-subtitle" variants={entrance}>{siteConfig.description}</motion.p>
      <motion.h2 className="hero-title" variants={entrance}>Seu momento de descanso<br />começa aqui.</motion.h2>
      <motion.p className="hero-copy" variants={entrance}>{siteConfig.introduction}</motion.p>
    </motion.header>
  )
}

function TropicalBackground() {
  return <div className="tropical-background" aria-hidden="true">
    {siteConfig.heroPhotoUrl && <Image src={siteConfig.heroPhotoUrl} alt="" fill priority sizes="100vw" className="hero-photo" unoptimized />}
    <div className="scene-overlay" />
    <div className="sun-glow" />
    <div className="leaf-shape leaf-left" />
    <div className="leaf-shape leaf-right" />
    <div className="scene-pool" />
  </div>
}

type LinkCardProps = {
  title: string
  description: string
  icon: ReactNode
  href?: string
  onClick?: () => void
  primary?: boolean
}

function LinkCard({ title, description, icon, href, onClick, primary }: LinkCardProps) {
  const reduceMotion = useReducedMotion()
  const className = `link-card${primary ? ' link-card-primary' : ''}`
  const motionProps = {
    whileHover: reduceMotion ? undefined : { y: -2 },
    whileTap: reduceMotion ? undefined : { scale: 0.975 },
    transition: { duration: reduceMotion ? 0 : 0.16 },
  }
  const content = <>
    <span className="link-icon">{icon}</span>
    <span className="link-copy"><strong>{title}</strong><small>{description}</small></span>
    <span className="link-arrow" aria-hidden="true"><ChevronRight size={18} /></span>
  </>
  return href
    ? <motion.a className={className} href={href} target="_blank" rel="noreferrer" {...motionProps}>{content}</motion.a>
    : <motion.button className={className} type="button" onClick={onClick} {...motionProps}>{content}</motion.button>
}

function BookingCTA() {
  return <LinkCard title="Faça sua reserva" description="Consulte as datas disponíveis." icon={<CalendarCheck size={22} aria-hidden="true" />} href={whatsappLink(siteConfig.messages.booking)} primary />
}

function GalleryModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const photos = siteConfig.galleryPhotos
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  const move = (direction: number) => setActiveIndex((current) => (current + direction + photos.length) % photos.length)

  return <AnimatePresence>
    {open && <motion.div className="modal-backdrop" role="presentation" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.section className="gallery-modal" role="dialog" aria-modal="true" aria-labelledby="gallery-title" onClick={(event) => event.stopPropagation()} initial={{ opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: reduceMotion ? 0 : 0.2 }}>
        <div className="modal-heading"><div><p className="eyebrow">UM LUGAR PARA DESACELERAR</p><h2 id="gallery-title">Conheça nosso espaço</h2></div><button className="close-button" type="button" onClick={onClose} aria-label="Fechar galeria"><X size={20} /></button></div>
        {photos.length ? <>
          <div className="gallery-image-wrap" onTouchStart={(event) => { (event.currentTarget as HTMLDivElement).dataset.touchX = String(event.touches[0].clientX) }} onTouchEnd={(event) => { const start = Number((event.currentTarget as HTMLDivElement).dataset.touchX); const delta = event.changedTouches[0].clientX - start; if (Math.abs(delta) > 45) move(delta < 0 ? 1 : -1) }}>
            <Image src={photos[activeIndex]} alt={`Fotografia ${activeIndex + 1} do Recanto do Sol`} fill sizes="(max-width: 600px) 90vw, 520px" className="gallery-image" />
            {photos.length > 1 && <><button className="gallery-nav gallery-prev" onClick={() => move(-1)} aria-label="Fotografia anterior"><ArrowLeft size={18} /></button><button className="gallery-nav gallery-next" onClick={() => move(1)} aria-label="Próxima fotografia"><ArrowRight size={18} /></button></>}
          </div>
          <p className="gallery-count">{activeIndex + 1} / {photos.length}</p>
        </> : <div className="gallery-empty"><span className="empty-icon"><Camera size={24} /></span><h3>Em breve, mais momentos de sol</h3><p>As fotos reais do espaço serão compartilhadas aqui. Enquanto isso, fale com a gente para conhecer todos os detalhes.</p></div>}
        <a className="modal-booking" href={whatsappLink(siteConfig.messages.booking)} target="_blank" rel="noreferrer">Consultar datas para reservar <ArrowUpRight size={16} /></a>
      </motion.section>
    </motion.div>}
  </AnimatePresence>
}

function Footer() {
  return <footer className="site-footer">
    <svg className="footer-wave" viewBox="0 0 1440 56" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 28 C220 5 360 43 590 25 C825 7 1030 42 1220 23 C1325 12 1385 15 1440 27 L1440 56 L0 56 Z" fill="currentColor" />
      <path d="M0 28 C220 5 360 43 590 25 C825 7 1030 42 1220 23 C1325 12 1385 15 1440 27" fill="none" stroke="#F2B233" strokeWidth="3" vectorEffect="non-scaling-stroke" />
    </svg>
    <Sun className="footer-sun" size={18} aria-hidden="true" />
    <p><strong>{siteConfig.name} © 2026</strong></p>
    <p>Seu próximo momento de lazer começa aqui.</p>
    <span className="footer-credit"><Code2 size={13} aria-hidden="true" /> Desenvolvido por Caike Marinho</span>
  </footer>
}

export default function LinkInBio() {
  const [galleryOpen, setGalleryOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const cards = [
    { title: 'Valores e informações', description: 'Consulte nossas condições de locação.', icon: <Coins size={21} aria-hidden="true" />, href: whatsappLink(siteConfig.messages.information) },
    { title: 'Como chegar', description: siteConfig.location.reference + '.', icon: <MapPin size={21} aria-hidden="true" />, href: mapsLink() },
    { title: 'Fale conosco', description: 'Estamos à disposição para atender você.', icon: <SiWhatsapp size={21} aria-hidden="true" />, href: whatsappLink(siteConfig.messages.contact) },
    { title: 'Nosso Instagram', description: 'Acompanhe nossas novidades.', icon: <SiInstagram size={21} aria-hidden="true" />, href: siteConfig.instagramUrl },
  ]
  return <main className="page-shell"><TropicalBackground /><div className="content-column">
    <BrandHeader />
    <motion.section id="links" className="links-section" aria-label="Links e informações" initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.075 } } }}>
      <motion.div variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: reduceMotion ? 0 : 0.4 }}><BookingCTA /></motion.div>
      <motion.button className="link-card" type="button" onClick={() => setGalleryOpen(true)} variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: reduceMotion ? 0 : 0.4 }} whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: 0.975 }}><span className="link-icon"><Images size={21} aria-hidden="true" /></span><span className="link-copy"><strong>Conheça nosso espaço</strong><small>Confira nossa estrutura de lazer</small></span><span className="link-arrow" aria-hidden="true"><ChevronRight size={18} /></span></motion.button>
      {cards.map((card) => <motion.div key={card.title} variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: reduceMotion ? 0 : 0.4 }}><LinkCard {...card} /></motion.div>)}
    </motion.section>
    <Footer />
  </div><GalleryModal open={galleryOpen} onClose={() => setGalleryOpen(false)} /></main>
}
