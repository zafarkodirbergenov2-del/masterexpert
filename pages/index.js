import { useEffect } from 'react'
import Head from 'next/head'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import TrustBar from '../components/TrustBar'
import Services from '../components/Services'
import Process from '../components/Process'
import Credentials from '../components/Credentials'
import Team from '../components/Team'
import Cases from '../components/Cases'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import WaFloat from '../components/WaFloat'

export default function Home() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-fade]')
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const delay = e.target.dataset.delay || '0'
          setTimeout(() => e.target.classList.add('in'), Number(delay))
          obs.unobserve(e.target)
        }
      })
    }, { threshold: 0.07, rootMargin: '0px 0px -36px 0px' })
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <>
      <Head>
        <title>MASTER EXPERT — Ko&apos;chmas mulk va biznesni rasmiy baholash | Toshkent</title>
        <meta name="description" content="Ko'chmas mulk, biznes, jihozlarni rasmiy baholash. Hujjat bankda o'tadi. 3 kunda tayyor. O'zbekiston bo'yicha akkreditatsiyalangan baholovchilar." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="MASTER EXPERT — Baholash kompaniyasi" />
        <meta property="og:description" content="Ko'chmas mulk, biznes va jihozlarni rasmiy baholash. 3 kunda tayyor, bankda o'tadi." />
        <link rel="icon" href="/images/logo.png" />
      </Head>

      <Navbar />

      <main>
        <Hero />
        <TrustBar />
        <Services />
        <Process />
        <Credentials />
        <Team />
        <Cases />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>

      <Footer />
      <WaFloat />
    </>
  )
}
