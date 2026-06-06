import Icon from './Icon'
const CREDS = [
  { ico:'check',    title:'Davlat litsenziyasi va akkreditatsiya',    desc:"O'zbekiston Respublikasi baholash qonuni asosida rasmiy litsenziya. NSOI standart." },
  { ico:'bank',     title:'25+ bank qabul qiladi',                   desc:"Ipoteka bank, Asaka, Kapitalbank, Xalq banki va boshqa yirik banklarning ro'yxatidamiz." },
  { ico:'shield',   title:'Qayta qilish kafolati',                   desc:"Hujjat bank yoki davlat organida rad etilsa — hech qanday qo'shimcha to'lovsiz qayta." },
  { ico:'docStamp', title:"To'liq maxfiylik",                        desc:"Sizning ma'lumotlaringiz uchunchi shaxslarga hech qachon berilmaydi. Shartnomada band." },
]
const STATS = [
  ['500+','Baholangan obyekt'],
  ['10+', 'Yillik tajriba'],
  ['25+', 'Bank hamkorlik'],
  ['3',   "Ish kuni (o'rtacha)"],
]
const BANKS = ['Ipoteka Bank','Asaka','Kapitalbank','Xalq Banki','Hamkorbank','SQB']
export default function Credentials() {
  return (
    <section className="sec sec-cream" id="trust">
      <div className="container">
        <div className="cg-grid">
          {/* Left */}
          <div className="fade" data-fade>
            <div className="eyebrow">Nima uchun biz?</div>
            <h2 style={{ fontSize:'clamp(1.75rem,3.5vw,2.25rem)', marginBottom:12 }}>
              O&apos;zbekistonda hujjati o&apos;tadiganlari shu yerda
            </h2>
            <p style={{ fontSize:'1.05rem', color:'var(--gray-600)', marginBottom:32, lineHeight:1.65 }}>
              10 yildan ortiq tajriba va 500+ muvaffaqiyatli loyiha — bu raqamlar ortida har bir mijozning ishonchi.
            </p>
            <div className="creds-list">
              {CREDS.map(c => (
                <div key={c.title} className="card cred-item">
                  <div className="cred-ico"><Icon name={c.ico} size={18} color="var(--me-indigo)" /></div>
                  <div>
                    <div className="cred-title">{c.title}</div>
                    <div className="cred-desc">{c.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="card banks-block">
              <div className="banks-label">Hamkorlik qilgan banklar</div>
              <div className="banks-row">
                {BANKS.map(b => <span key={b} className="bank-chip">{b}</span>)}
              </div>
            </div>
          </div>
          {/* Right */}
          <div className="fade" data-fade data-delay="150">
            <div className="stats-panel">
              {STATS.map(([n,l], i) => (
                <div key={l} className="stat-cell">
                  <div className="stat-n">
                    {n.replace('+','')}{n.includes('+') && <span className="stat-plus">+</span>}
                  </div>
                  <div className="stat-l">{l}</div>
                </div>
              ))}
            </div>
            <div className="card guar-card">
              <div className="guar-ico"><Icon name="shield" size={18} color="var(--me-red)" /></div>
              <div>
                <div className="guar-title">Kafolat</div>
                <div className="guar-desc">Hujjat rad etilsa — bepul qayta tayyorlaymiz. Bu bizning asosiy majburiyatimiz.</div>
              </div>
            </div>
            <div className="cta-mini">
              <div>
                <div className="cta-mini-t">Hozir murojaat qiling</div>
                <div className="cta-mini-s">1 soat ichida javob beramiz</div>
              </div>
              <a href="#contact" className="btn btn-accent btn-sm">
                Bepul maslahat <Icon name="arrow" size={14}/>
              </a>
            </div>
          </div>
        </div>
      </div>
      <style jsx>{`
        .cg-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 52px; align-items: start; }
        .creds-list { display: flex; flex-direction: column; gap: 10px; margin-bottom: 12px; }
        .cred-item { display: flex; gap: 14px; padding: 14px 16px; }
        .cred-ico { width: 34px; height: 34px; border-radius: var(--r-xs); background: var(--me-indigo-50); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .cred-title { font-size: 14px; font-weight: 600; margin-bottom: 3px; }
        .cred-desc { font-size: 12.5px; color: var(--gray-600); line-height: 1.55; }
        .banks-block { margin-top: 12px; padding: 16px 18px; }
        .banks-label { font-family: var(--font-mono); font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: var(--gray-500); margin-bottom: 12px; }
        .banks-row { display: flex; flex-wrap: wrap; gap: 7px; }
        .bank-chip { padding: 4px 10px; border: 1px solid var(--border-strong); border-radius: var(--r-xs); font-size: 12px; font-weight: 600; color: var(--gray-600); }
        .stats-panel { background: var(--me-indigo); border-radius: var(--r-xl); display: grid; grid-template-columns: 1fr 1fr; overflow: hidden; }
        .stat-cell { padding: 32px 24px; text-align: center; border-right: 1px solid rgba(255,255,255,.1); border-bottom: 1px solid rgba(255,255,255,.1); }
        .stat-cell:nth-child(2n) { border-right: none; }
        .stat-cell:nth-child(3), .stat-cell:nth-child(4) { border-bottom: none; }
        .stat-n { font-family: var(--font-display); font-size: 40px; font-weight: 700; color: #fff; line-height: 1; letter-spacing: -0.02em; }
        .stat-plus { color: var(--me-red); }
        .stat-l { font-family: var(--font-mono); font-size: 11px; color: rgba(255,255,255,.45); margin-top: 8px; letter-spacing: .04em; line-height: 1.4; }
        .guar-card { margin-top: 12px; display: flex; gap: 12px; padding: 16px 18px; }
        .guar-ico { width: 34px; height: 34px; border-radius: var(--r-xs); background: var(--me-red-50); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .guar-title { font-size: 14px; font-weight: 600; margin-bottom: 3px; }
        .guar-desc { font-size: 12.5px; color: var(--gray-600); line-height: 1.55; }
        .cta-mini { margin-top: 12px; background: var(--me-ink); border-radius: var(--r-lg); padding: 20px 22px; display: flex; align-items: center; justify-content: space-between; gap: 14px; }
        .cta-mini-t { font-weight: 600; font-size: 14px; color: #fff; margin-bottom: 3px; }
        .cta-mini-s { font-size: 12px; color: var(--gray-400); }
        @media(max-width:900px) { .cg-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
