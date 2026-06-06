const CASES = [
  {
    tag:"Ko'chmas mulk", title:"Toshkentdagi tijorat binosi uchun kredit baholash",
    rows:[
      { c:'#E24B4A', t:"Boshqa kompaniya bergan hisobot Asaka bankda rad etilgan, muddat 5 kun qolgan" },
      { c:'#378ADD', t:"Tezkor ko'rik, bozor va daromad yondashuvi kombinatsiyasi, bank talablari asosida" },
      { c:'#55B87A', t:"3 kunda tayyor, birinchi urinishda qabul qilindi" },
    ],
    result:"✅ Mijoz 1.8 mlrd so'mlik kredit oldi",
  },
  {
    tag:"Biznes baholash", title:"Ishlab chiqarish korxonasini sotish uchun baholash",
    rows:[
      { c:'#E24B4A', t:"Xaridor va sotuvchi narx bo'yicha kelisha olmadi, mustaqil baho kerak edi" },
      { c:'#378ADD', t:"DCF modeli + bozor taqqoslama, 3 yillik moliyaviy tahlil" },
      { c:'#55B87A', t:"Ikki tomon hujjatni qabul qildi, bitim yakunlandi" },
    ],
    result:"✅ 4.5 mlrd so'mlik bitim yakunlandi",
  },
  {
    tag:"Biznes-reja", title:"Yangi ishlab chiqarish loyihasi uchun TEO",
    rows:[
      { c:'#E24B4A', t:"Davlat dasturidan kredit olish uchun to'liq moliyaviy model kerak edi" },
      { c:'#378ADD', t:"5 yillik moliyaviy prognoz, IRR/NPV hisobi, sezgirlik tahlili" },
      { c:'#55B87A', t:"Loyiha bank komissiyasidan 1-urinishda o'tdi" },
    ],
    result:"✅ 2.2 mlrd so'mlik subsidiyalangan kredit",
  },
]
export default function Cases() {
  return (
    <section className="sec sec-ink" id="cases">
      <div className="container">
        <div className="ch fade" data-fade>
          <div className="eyebrow">Kases studiya</div>
          <h2 style={{ color:'#fff', fontSize:'clamp(1.9rem,4vw,2.5rem)', marginBottom:12 }}>Real natijalar, real mijozlar</h2>
          <p style={{ color:'var(--gray-400)', fontSize:'1.05rem', maxWidth:'50ch', lineHeight:1.65 }}>
            Muammo → Yondashuv → Natija. Mijoz ma&apos;lumotlari maxfiylik asosida o&apos;zgartirilgan.
          </p>
        </div>
        <div className="cases-grid">
          {CASES.map((c, i) => (
            <div key={i} className="case-card fade" data-fade data-delay={String(i * 90)}>
              <span className="badge badge-red" style={{ marginBottom:16, display:'inline-flex' }}>{c.tag}</span>
              <h3 className="case-title">{c.title}</h3>
              <div className="case-rows">
                {c.rows.map((r, j) => (
                  <div key={j} className="case-row">
                    <span className="case-dot" style={{ background: r.c }} />
                    <span className="case-row-t">{r.t}</span>
                  </div>
                ))}
              </div>
              <div className="case-result">{c.result}</div>
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        .ch { margin-bottom: 52px; }
        .cases-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 20px; }
        .case-card { background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.08); border-radius: var(--r-xl); padding: 26px; transition: all .25s; }
        .case-card:hover { border-color: rgba(42,42,133,.45); background: rgba(42,42,133,.08); }
        .case-title { font-family: var(--font-display); font-size: 1.05rem; color: #fff; margin-bottom: 18px; line-height: 1.35; }
        .case-rows { display: flex; flex-direction: column; gap: 10px; margin-bottom: 20px; }
        .case-row { display: flex; gap: 10px; align-items: flex-start; }
        .case-dot { width: 7px; height: 7px; border-radius: 50%; margin-top: 6px; flex-shrink: 0; }
        .case-row-t { font-size: 13px; color: rgba(255,255,255,.48); line-height: 1.55; }
        .case-result { background: rgba(42,42,133,.2); border: 1px solid rgba(42,42,133,.3); border-radius: var(--r-sm); padding: 12px 15px; font-size: 14px; color: rgba(255,255,255,.85); font-weight: 600; }
        @media(max-width:900px) { .cases-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
