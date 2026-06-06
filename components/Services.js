import Icon from './Icon'
const SVCS = [
  { n:'01', ico:'building',   name:"Ko'chmas mulk baholash",  desc:"Turar-joy, tijorat binolar, yer uchastkasi. Bank va notariusda qabul qilinadi.",     tags:['Kredit','Sotish'],    price:"300 000 so'm" },
  { n:'02', ico:'briefcase',  name:'Biznes baholash',          desc:"Korxona, kompaniya ulushi, brendning bozor qiymati. M&A, ustav kapitali uchun.",    tags:['M&A','Ustav'],        price:"500 000 so'm" },
  { n:'03', ico:'calculator', name:'Jihozlar va texnika',      desc:"Ishlab chiqarish liniyalari, transport, maxsus uskunalar. IFRS va qayta baholash.", tags:['Garov','Lizing'],     price:"200 000 so'm" },
  { n:'04', ico:'layers',     name:'Qurilayotgan obyektlar',   desc:"Tugallanmagan qurilish, bosqichma-bosqich baholash. Loyiha moliyalashtirish.",       tags:['Loyiha','Bank'],      price:"400 000 so'm" },
  { n:'05', ico:'report',     name:'Biznes-reja (TEO)',        desc:"To'liq moliyaviy model, bozor tahlili, investitsiya qaytimi. Bank va investorlar.", tags:['Kredit','Investor'],  price:"600 000 so'm" },
  { n:'06', ico:'gavel',      name:'Sud ekspertizasi',         desc:"Mulkiy nizolar, meros, davlat tortishuvlari uchun mustaqil ekspert xulosasi.",      tags:['Sud','Arbitraj'],     price:"400 000 so'm" },
]
export default function Services() {
  return (
    <section className="sec sec-cream" id="services">
      <div className="container">
        <div className="sec-head fade" data-fade>
          <div className="eyebrow">Xizmatlarimiz</div>
          <h2 className="sec-title">Qaysi mulkni baholaymiz</h2>
          <p className="sec-lead">Har bir xizmat uchun tajribali mutaxassis, standart hisobot va bank/davlat organlarida qabul qilinishi kafolatlanadi.</p>
        </div>
        <div className="svc-grid">
          {SVCS.map((s, i) => (
            <div key={s.n} className="svc-card card fade" data-fade data-delay={String((i % 3) * 80)}>
              <div className="svc-top-bar" />
              <div className="svc-num">{s.n}</div>
              <div className="svc-ico"><Icon name={s.ico} size={22} color="var(--me-indigo)" /></div>
              <h3 className="svc-name">{s.name}</h3>
              <p className="svc-desc">{s.desc}</p>
              <div className="svc-tags">
                {s.tags.map(t => <span key={t} className="badge badge-indigo">{t}</span>)}
              </div>
              <div className="svc-foot">
                <span className="svc-price">{s.price}dan</span>
                <a href="#contact" className="svc-link">
                  So&apos;rov <Icon name="arrow" size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        .sec-head { margin-bottom: 52px; }
        .sec-title { font-size: clamp(1.9rem,4vw,2.5rem); margin-bottom: 12px; }
        .sec-lead { font-size: 1.05rem; color: var(--gray-600); max-width: 56ch; line-height: 1.65; }
        .svc-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 20px; }
        .svc-card { position: relative; overflow: hidden; }
        .svc-top-bar { position: absolute; top: 0; left: 0; right: 0; height: 3px; background: var(--me-red); transform: scaleX(0); transform-origin: left; transition: transform .3s; }
        .svc-card:hover .svc-top-bar { transform: scaleX(1); }
        .svc-num { font-family: var(--font-mono); font-size: 11px; color: var(--me-red); letter-spacing: .1em; margin-bottom: 12px; }
        .svc-ico { width: 44px; height: 44px; border-radius: var(--r-sm); background: var(--me-indigo-50); display: flex; align-items: center; justify-content: center; margin-bottom: 14px; }
        .svc-name { font-size: 1.15rem; font-weight: 600; margin-bottom: 8px; }
        .svc-desc { font-size: 13.5px; color: var(--gray-600); line-height: 1.6; margin-bottom: 14px; }
        .svc-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 16px; }
        .svc-foot { display: flex; align-items: center; justify-content: space-between; padding-top: 14px; border-top: 1px solid var(--border); }
        .svc-price { font-family: var(--font-mono); font-size: 12px; color: var(--gray-500); }
        .svc-link { display: inline-flex; align-items: center; gap: 5px; font-size: 13px; font-weight: 600; color: var(--me-indigo); transition: color .18s; }
        .svc-link:hover { color: var(--me-red); }
        @media(max-width:900px) { .svc-grid { grid-template-columns: 1fr 1fr !important; } }
        @media(max-width:580px) { .svc-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
