import { useState } from 'react'
import Icon from './Icon'
const SVCS = ["Ko'chmas mulk baholash","Biznes baholash","Jihozlar va texnika","Biznes-reja (TEO)","Sud ekspertizasi","Boshqa"]
export default function Contact() {
  const [form, setForm] = useState({ name:'', phone:'', service:'', note:'' })
  const [sent, setSent] = useState(false)
  const set = k => e => setForm(f => ({...f, [k]: e.target.value}))
  return (
    <section className="sec sec-indigo" id="contact">
      <div className="ct-grid-bg" />
      <div className="container ct-inner">
        {/* Left */}
        <div className="ct-left fade" data-fade>
          <div className="eyebrow" style={{ color:'var(--me-red)' }}>Murojaat qiling</div>
          <h2 className="ct-h2">
            Mulkingiz qiymatini{' '}
            <span style={{ color:'var(--me-red)' }}>birinchi urinishda</span>{' '}
            aniqlang
          </h2>
          <p className="ct-sub">
            Bepul 15 daqiqalik konsultatsiya — vaziyatingizni tushuntirasiz, biz qanday yordam bera olishimizni aytamiz.
          </p>
          {[
            ['shield',   "Hujjat qaytarilsa — bepul qayta qilamiz"],
            ['clock',    "1 soat ichida javob beramiz"],
            ['docStamp', "Rasmiy shartnoma imzosiz boshlamaymiz"],
          ].map(([ico, txt]) => (
            <div key={txt} className="ct-guar">
              <div className="ct-guar-ico"><Icon name={ico} size={16} color="rgba(255,255,255,.8)"/></div>
              <span className="ct-guar-txt">{txt}</span>
            </div>
          ))}
          <div className="ct-contacts">
            <a href="tel:+998900000000" className="ct-link"><Icon name="phone" size={17} color="var(--me-red)"/> +998 90 000-00-00</a>
            <a href="https://wa.me/998900000000" target="_blank" rel="noopener" className="ct-link"><Icon name="mail" size={17} color="var(--me-red)"/> WhatsApp orqali yozish</a>
            <a href="mailto:info@masterexpert.uz" className="ct-link" style={{ opacity:.65 }}><Icon name="mail" size={17} color="rgba(255,255,255,.4)"/> info@masterexpert.uz</a>
          </div>
        </div>
        {/* Right */}
        <div className="ct-right fade" data-fade data-delay="150">
          <div className="ct-form-wrap">
            {sent ? (
              <div className="ct-thanks">
                <div className="ct-thanks-ico"><Icon name="shield" size={30} color="var(--success)"/></div>
                <h3 style={{ fontSize:'1.2rem', marginBottom:8 }}>Murojaatingiz qabul qilindi!</h3>
                <p style={{ fontSize:14, color:'var(--gray-600)', lineHeight:1.6 }}>1 soat ichida mutaxassis siz bilan bog&apos;lanadi. Rahmat!</p>
              </div>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setSent(true) }}>
                <h3 className="ct-form-title">Bepul konsultatsiya olish</h3>
                {[
                  { lbl:'Ismingiz', k:'name', type:'text', ph:'Ism Familiya', req:true },
                  { lbl:'Telefon', k:'phone', type:'tel', ph:'+998 90 000-00-00', req:true },
                ].map(f => (
                  <div key={f.k} className="ct-field">
                    <label className="ct-label">{f.lbl}</label>
                    <input type={f.type} placeholder={f.ph} required={f.req} value={form[f.k]} onChange={set(f.k)} className="ct-input" />
                  </div>
                ))}
                <div className="ct-field">
                  <label className="ct-label">Xizmat turi</label>
                  <select value={form.service} onChange={set('service')} className="ct-input">
                    <option value="">Tanlang...</option>
                    {SVCS.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="ct-field">
                  <label className="ct-label">Izoh (ixtiyoriy)</label>
                  <textarea rows={3} placeholder="Qisqacha vaziyatingizni tushuntiring..." value={form.note} onChange={set('note')} className="ct-input ct-ta" />
                </div>
                <button type="submit" className="btn btn-accent btn-lg ct-submit">
                  Yuborish <Icon name="arrow" size={18}/>
                </button>
                <p className="ct-note">Ma&apos;lumotlaringiz faqat biz bilan bog&apos;lanish uchun ishlatiladi.</p>
              </form>
            )}
          </div>
        </div>
      </div>
      <style jsx>{`
        .ct-grid-bg { position: absolute; inset: 0; background-image: linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px); background-size: 48px 48px; opacity:.5; pointer-events:none; }
        .sec-indigo { position: relative; overflow: hidden; }
        .ct-inner { position: relative; z-index: 2; display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: start; }
        .ct-h2 { font-size: clamp(1.9rem,4vw,2.75rem); color: #fff; margin-bottom: 14px; line-height: 1.1; }
        .ct-sub { font-size: 16px; color: rgba(255,255,255,.6); line-height: 1.7; margin-bottom: 30px; }
        .ct-guar { display: flex; align-items: center; gap: 11px; margin-bottom: 12px; }
        .ct-guar-ico { width: 30px; height: 30px; border-radius: var(--r-xs); background: rgba(255,255,255,.1); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .ct-guar-txt { font-size: 14px; color: rgba(255,255,255,.75); }
        .ct-contacts { margin-top: 32px; display: flex; flex-direction: column; gap: 12px; }
        .ct-link { display: flex; align-items: center; gap: 9px; font-size: 15px; color: #fff; font-weight: 600; }
        .ct-form-wrap { background: #fff; border-radius: var(--r-xl); padding: 34px; box-shadow: var(--sh-4); }
        .ct-form-title { font-size: 1.2rem; font-weight: 700; margin-bottom: 22px; }
        .ct-field { margin-bottom: 16px; }
        .ct-label { display: block; font-size: 13px; font-weight: 600; color: var(--gray-700); margin-bottom: 6px; }
        .ct-input { width: 100%; padding: 12px 14px; border: 1.5px solid var(--border-strong); border-radius: var(--r-sm); font-family: var(--font-body); font-size: 15px; color: var(--me-ink); background: #fff; outline: none; transition: border-color .16s; appearance: none; }
        .ct-input:focus { border-color: var(--me-indigo); box-shadow: 0 0 0 3px var(--me-indigo-100); }
        .ct-ta { resize: vertical; }
        .ct-submit { width: 100%; justify-content: center; }
        .ct-note { font-size: 11px; color: var(--gray-400); text-align: center; margin-top: 10px; }
        .ct-thanks { text-align: center; padding: 20px 0; }
        .ct-thanks-ico { width: 64px; height: 64px; border-radius: 50%; background: var(--success-bg); display: flex; align-items: center; justify-content: center; margin: 0 auto 18px; }
        @media(max-width:900px) { .ct-inner { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
