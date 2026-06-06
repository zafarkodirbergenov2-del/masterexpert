import { useState } from 'react'
const FAQS = [
  { q:"Hujjat bankda o'tmasligi mumkinmi?",             a:"Bizning hisobotlarimiz O'zbekistondagi 25+ bank tomonidan qabul qilinadi. Agar birinchi urinishda rad etilsa, qayta tayyorlash bepul. Bu bizning asosiy kafolatimiz." },
  { q:"Baholash qancha vaqt oladi?",                    a:"Oddiy ko'chmas mulk uchun 2–3 ish kuni. Murakkab biznes yoki zavod uchun 5–7 kun. Tezkor xizmat ham bor — 1 kun (qo'shimcha to'lov bilan)." },
  { q:"Narx qancha?",                                   a:"Narx obyekt turi va murakkabligiga qarab 300 000 so'mdan boshlanadi. Bepul konsultatsiyada aniq narx aytiladi. Shartnomada belgilanadi — keyinchalik o'zgarmaydi." },
  { q:"Qanday hujjatlar kerak?",                        a:"Ko'chmas mulk uchun: texnik pasport, mulk guvohnomasi, shaxsni tasdiqlovchi hujjat. Biznes uchun: ta'sis hujjatlari, moliyaviy hisobotlar (oxirgi 2–3 yil)." },
  { q:"Hujjat qancha muddat amal qiladi?",              a:"Odatda 6 oydan 1 yilgacha. Bank yoki organ talabiga qarab farq qiladi. Muddati o'tgan hujjat uchun qayta baholash imkoniyati mavjud." },
  { q:"Toshkentdan tashqarida ham ishlaysizmi?",        a:"Ha, O'zbekistonning barcha viloyatlarida xizmat ko'rsatamiz. Viloyatlarda ko'rik uchun safar xarajatlari alohida kelishiladi." },
  { q:"To'lov qanday amalga oshiriladi?",               a:"Shartnomada 50% avans, hujjat topshirilishida 50%. Naqd, plastik karta yoki bank o'tkazmasi. Yuridik shaxslar uchun hisob-faktura." },
  { q:"Bir vaqtda bir nechta obyekt baholash mumkinmi?", a:"Ha, portfolio baholash xizmati bor. Bir nechta obyekt baholanganda narxda chegirma ko'zda tutiladi. Korporativ mijozlar uchun alohida shartlar." },
]
export default function FAQ() {
  const [open, setOpen] = useState(null)
  return (
    <section className="sec" id="faq">
      <div className="container">
        <div className="fh fade" data-fade style={{ textAlign:'center', marginBottom:52 }}>
          <div className="eyebrow" style={{ justifyContent:'center' }}>FAQ</div>
          <h2 style={{ fontSize:'clamp(1.9rem,4vw,2.5rem)', marginBottom:10 }}>Ko&apos;p so&apos;raladigan savollar</h2>
          <p style={{ color:'var(--gray-600)', maxWidth:'46ch', margin:'0 auto' }}>Savol topmasangiz — bepul konsultatsiyaga murojaat qiling.</p>
        </div>
        <div className="faq-grid">
          {FAQS.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={i} className={`faq-item${isOpen ? ' faq-open' : ''}`}>
                <button className="faq-q" onClick={() => setOpen(isOpen ? null : i)}>
                  <span>{f.q}</span>
                  <span className="faq-plus">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && <div className="faq-a">{f.a}</div>}
              </div>
            )
          })}
        </div>
      </div>
      <style jsx>{`
        .faq-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; max-width: 980px; margin: 0 auto; }
        .faq-item { border: 1px solid var(--border); border-radius: var(--r-md); overflow: hidden; transition: border-color .18s; }
        .faq-open { border-color: var(--me-indigo); }
        .faq-q { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 16px 18px; background: transparent; cursor: pointer; text-align: left; font-family: var(--font-body); font-size: 14px; font-weight: 600; color: var(--me-ink); border: none; transition: background .18s; }
        .faq-open .faq-q { background: var(--me-indigo-50); }
        .faq-plus { color: var(--me-red); font-size: 20px; line-height: 1; flex-shrink: 0; font-weight: 400; }
        .faq-a { padding: 0 18px 16px; font-size: 13.5px; color: var(--gray-600); line-height: 1.7; }
        @media(max-width:700px) { .faq-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
