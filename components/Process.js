import Icon from './Icon'
const STEPS = [
  { n:'01', ico:'phone',      title:'Bepul maslahat',       desc:"Murojaat qilasiz — 1 soat ichida mutaxassis bog'lanadi, xizmat turini aniqlaymiz.", time:'⚡ 1 soat ichida' },
  { n:'02', ico:'search',     title:"Hujjatlar va ko'rik",  desc:"Kerakli hujjatlar ro'yxatini beramiz. Mutaxassis obyektga borib ko'rik o'tkazadi.", time:'📋 1–2 kun' },
  { n:'03', ico:'calculator', title:'Hisob-kitob',          desc:"Bozor, daromad va qiyos yondashuvlari asosida qiymat aniqlanadi. Rasmiy standart.", time:'🔬 1–2 kun' },
  { n:'04', ico:'shield',     title:'Topshirish + kafolat', desc:"Rasmiy hisobot muhrlangan holda beriladi. Rad etilsa — bepul qayta tayyorlaymiz.", time:'✅ Kafolat bilan' },
]
export default function Process() {
  return (
    <section className="sec sec-ink" id="process">
      <div className="container">
        <div className="ph fade" data-fade>
          <div className="eyebrow">Jarayon</div>
          <h2 style={{ color:'#fff', fontSize:'clamp(1.9rem,4vw,2.5rem)', marginBottom:12 }}>4 oddiy qadam</h2>
          <p style={{ color:'var(--gray-400)', fontSize:'1.05rem', maxWidth:'46ch', lineHeight:1.65 }}>
            Siz faqat hujjatlarni tayyorlaysiz — qolganini biz hal qilamiz.
          </p>
        </div>
        <div className="steps-grid">
          {STEPS.map((s, i) => (
            <div key={s.n} className="step fade" data-fade data-delay={String(i * 90)}>
              <div className="step-n">{s.n}</div>
              <div className="step-ico"><Icon name={s.ico} size={20} color="var(--me-red)" /></div>
              <h3 className="step-title">{s.title}</h3>
              <p className="step-desc">{s.desc}</p>
              <div className="step-time">{s.time}</div>
            </div>
          ))}
        </div>
        <div className="proc-cta fade" data-fade>
          <a href="#contact" className="btn btn-accent btn-lg">
            Hoziroq boshlash <Icon name="arrow" size={18}/>
          </a>
        </div>
      </div>
      <style jsx>{`
        .ph { margin-bottom: 52px; }
        .steps-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 2px; }
        .step {
          background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.07);
          padding: 26px 20px; transition: all .25s;
        }
        .step:hover { background: rgba(42,42,133,.12); border-color: rgba(42,42,133,.4); }
        .step-n { font-family: var(--font-display); font-size: 40px; font-weight: 700; color: rgba(255,255,255,.06); line-height: 1; margin-bottom: 14px; }
        .step-ico { width: 38px; height: 38px; border-radius: var(--r-xs); background: rgba(214,46,56,.14); display: flex; align-items: center; justify-content: center; margin-bottom: 14px; }
        .step-title { font-size: 1rem; font-weight: 600; color: #fff; margin-bottom: 8px; }
        .step-desc { font-size: 13px; color: rgba(255,255,255,.44); line-height: 1.65; }
        .step-time { display: inline-flex; align-items: center; gap: 5px; margin-top: 16px; font-family: var(--font-mono); font-size: 11px; color: var(--me-red); background: rgba(214,46,56,.1); padding: 4px 10px; border-radius: var(--r-pill); }
        .proc-cta { margin-top: 52px; text-align: center; }
        @media(max-width:900px) { .steps-grid { grid-template-columns: 1fr 1fr !important; } }
        @media(max-width:580px) { .steps-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
