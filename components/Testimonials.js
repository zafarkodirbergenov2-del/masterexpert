const REVS = [
  { init:'JT', name:'Jahongir T.',  role:'Kichik biznes egasi, Toshkent',       text:"Ipoteka kredit uchun garov hujjati kerak edi. Uch kun ichida tayyor bo'ldi va bank birinchi urinishda qabul qildi. Boshqalarda bir oy sarflagan bo'lardim." },
  { init:'BN', name:'Bahodir N.',   role:'Ishlab chiqarish korxonasi direktori', text:"Zavodimizni sotish uchun baholash kerak edi. Mustaqil ekspertiza xaridor va biz uchun ham ishonchli bo'ldi. Natijadan juda mamnun." },
  { init:'SM', name:'Sarvar M.',    role:'Startup asoschisi',                   text:"Biznes-reja va TEO kerak edi. Moliyaviy model juda professional chiqdi. Davlat bankining ekspertizasidan bir urinishda o'tdi. Rahmat!" },
  { init:'ZX', name:'Zulfiya X.',   role:'Kompaniya direktori, Samarqand',      text:"Ustav kapitaliga mulk qo'shish uchun baholash kerak edi. Tez, sifatli va narxi adolatli. Notariusda hech qanday muammo bo'lmadi." },
]
export default function Testimonials() {
  return (
    <section className="sec sec-cream" id="reviews">
      <div className="container">
        <div className="revh fade" data-fade style={{ textAlign:'center', marginBottom:52 }}>
          <div className="eyebrow" style={{ justifyContent:'center' }}>Sharhlar</div>
          <h2 style={{ fontSize:'clamp(1.9rem,4vw,2.5rem)' }}>Mijozlarimiz nima deydi</h2>
        </div>
        <div className="rev-grid">
          {REVS.map((r, i) => (
            <div key={i} className="card rev-card fade" data-fade data-delay={String((i % 2) * 100)}>
              <div className="rev-stars">★★★★★</div>
              <p className="rev-text">&quot;{r.text}&quot;</p>
              <div className="rev-author">
                <div className="rev-av">{r.init}</div>
                <div>
                  <div className="rev-name">{r.name}</div>
                  <div className="rev-role">{r.role}</div>
                  <div className="rev-tag">✓ Tasdiqlangan mijoz</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        .rev-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .rev-stars { color: #F5A623; font-size: 14px; letter-spacing: 2px; margin-bottom: 14px; }
        .rev-text { font-size: 15px; color: var(--gray-700); line-height: 1.72; margin-bottom: 20px; font-style: italic; }
        .rev-author { display: flex; gap: 12px; align-items: center; }
        .rev-av { width: 42px; height: 42px; border-radius: 50%; background: var(--me-indigo); display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 700; font-size: 14px; color: #fff; flex-shrink: 0; }
        .rev-name { font-weight: 600; font-size: 14px; margin-bottom: 1px; }
        .rev-role { font-size: 12px; color: var(--gray-500); }
        .rev-tag { display: inline-flex; align-items: center; gap: 4px; font-size: 10px; color: var(--success); background: var(--success-bg); padding: 2px 8px; border-radius: var(--r-pill); margin-top: 5px; font-weight: 600; }
        @media(max-width:680px) { .rev-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
