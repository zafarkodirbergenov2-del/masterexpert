import Image from 'next/image'
const COLS = [
  { title:'Xizmatlar', links:["Ko'chmas mulk","Biznes baholash","Jihozlar","Biznes-reja","Sud ekspertizasi"] },
  { title:'Kompaniya',  links:['Biz haqimizda','Jamoa','Litsenziyalar','Kases studiyalar','Blog'] },
  { title:'Aloqa',      links:['+998 90 000-00-00','info@masterexpert.uz','Toshkent, [manzil]','Du–Ju: 9:00–18:00','WhatsApp'] },
]
export default function Footer() {
  return (
    <footer className="ft-wrap">
      <div className="container">
        <div className="ft-grid">
          <div className="ft-brand">
            <div className="ft-logo-row">
              <Image src="/images/logo.png" alt="Master Expert" width={40} height={34} style={{ objectFit:'contain' }}/>
              <div>
                <div className="ft-brand-name">MASTER EXPERT</div>
                <div className="ft-brand-sub">Baholash kompaniyasi</div>
              </div>
            </div>
            <p className="ft-desc">O'zbekiston bo'yicha akkreditatsiyalangan mustaqil baholash kompaniyasi. 10+ yil tajriba, 500+ muvaffaqiyatli loyiha.</p>
          </div>
          {COLS.map(col => (
            <div key={col.title}>
              <div className="ft-col-title">{col.title}</div>
              {col.links.map(l => <a key={l} href="#" className="ft-link">{l}</a>)}
            </div>
          ))}
        </div>
        <div className="ft-bottom">
          <span className="ft-copy">© 2025 MASTER EXPERT. Barcha huquqlar himoyalangan.</span>
          <span className="ft-lic">Litsenziya: [raqam] · O&apos;zbekiston Respublikasi</span>
        </div>
      </div>
      <style jsx>{`
        .ft-wrap { background: #080b0d; border-top: 1px solid rgba(255,255,255,.07); padding: 52px 0 0; }
        .ft-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 40px; padding-bottom: 40px; border-bottom: 1px solid rgba(255,255,255,.07); }
        .ft-logo-row { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
        .ft-brand-name { font-family: var(--font-display); font-weight: 700; font-size: 13px; letter-spacing: .14em; color: #fff; }
        .ft-brand-sub { font-family: var(--font-mono); font-size: 9px; letter-spacing: .12em; color: var(--gray-500); text-transform: uppercase; }
        .ft-desc { font-size: 13px; color: var(--gray-600); line-height: 1.7; max-width: 240px; }
        .ft-col-title { font-family: var(--font-mono); font-size: 11px; letter-spacing: .14em; text-transform: uppercase; color: var(--gray-500); margin-bottom: 14px; }
        .ft-link { display: block; font-size: 13px; color: var(--gray-500); margin-bottom: 9px; transition: color .18s; }
        .ft-link:hover { color: #fff; }
        .ft-bottom { display: flex; justify-content: space-between; align-items: center; padding: 18px 0; flex-wrap: wrap; gap: 8px; }
        .ft-copy { font-size: 12px; color: var(--gray-700); }
        .ft-lic { font-family: var(--font-mono); font-size: 11px; color: rgba(214,46,56,.45); }
        @media(max-width:900px) { .ft-grid { grid-template-columns: 1fr 1fr !important; } }
        @media(max-width:500px) { .ft-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </footer>
  )
}
