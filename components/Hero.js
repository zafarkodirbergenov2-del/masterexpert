import Icon from './Icon'

const TRIGGERS = [
  { icon: 'bank',      label: 'Bank krediti uchun garov baholash kerak' },
  { icon: 'handshake', label: "Biznesimni sotmoqchi yoki sherik jalb qilmoqchiman" },
  { icon: 'layers',    label: "Ustav kapitaliga mulk qo'shmoqchiman" },
  { icon: 'gavel',     label: 'Sud yoki soliq organi uchun hujjat kerak' },
  { icon: 'briefcase', label: 'Investitsiya uchun biznes-reja kerak' },
]

export default function Hero() {
  return (
    <section className="hero-wrap">
      {/* Grid overlay */}
      <div className="hero-grid-bg" />
      {/* Watermark */}
      <div className="hero-wm" aria-hidden>MASTER<br/>EXPERT</div>

      <div className="container hero-inner">
        {/* LEFT */}
        <div className="hero-left fade" data-fade>
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            <span>Akkreditatsiyalangan baholash kompaniyasi</span>
          </div>

          <h1 className="hero-h1">
            Ko&apos;chmas mulk va biznesingizni{' '}
            <span style={{ color: 'var(--me-red)' }}>rasmiy baholash</span>{' '}
            — bankda o&apos;tadi
          </h1>

          <p className="hero-sub">
            Kredit, tender, sherik jalb qilish yoki sotish — qaysi maqsad bo&apos;lsa ham,{' '}
            <strong style={{ color: '#fff' }}>3 ish kunida</strong> tayyor rasmiy hujjat.
            Birinchi urinishda qabul qilinishi kafolatlanadi.
          </p>

          <div className="hero-ctas">
            <a href="#contact" className="btn btn-accent btn-lg">
              Bepul konsultatsiya <Icon name="arrow" size={18} />
            </a>
            <a href="https://wa.me/998900000000" className="btn btn-ghost-w btn-lg" target="_blank" rel="noopener">
              <WaIcon /> WhatsApp
            </a>
          </div>

          <div className="hero-stats">
            {[['500+','Baholangan obyekt'],['10+','Yil tajriba'],['100%','Bankda qabul']].map(([n,l]) => (
              <div key={l} className="hero-stat">
                <div className="hero-stat-n">{n}</div>
                <div className="hero-stat-l">{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — trigger card */}
        <div className="hero-right fade" data-fade data-delay="150">
          <div className="trigger-card">
            <div className="trigger-card-title">Sizga qaysi holat mos keladi?</div>
            {TRIGGERS.map(t => (
              <a key={t.label} href="#contact" className="trigger-item">
                <div className="trigger-ico">
                  <Icon name={t.icon} size={16} color="var(--me-indigo-100)" />
                </div>
                <span className="trigger-text">{t.label}</span>
                <Icon name="arrow" size={14} color="var(--me-red)" />
              </a>
            ))}
            <a href="#contact" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 16 }}>
              Bepul maslahat olish <Icon name="arrow" size={16} />
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero-wrap {
          background: var(--me-ink);
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding-top: 68px;
          position: relative;
          overflow: hidden;
        }
        .hero-grid-bg {
          position: absolute; inset: 0;
          background-image: linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px);
          background-size: 48px 48px;
          mask-image: radial-gradient(120% 90% at 80% 10%, #000, transparent 70%);
          -webkit-mask-image: radial-gradient(120% 90% at 80% 10%, #000, transparent 70%);
        }
        .hero-wm {
          position: absolute; right: -40px; top: 50%; transform: translateY(-50%);
          font-family: var(--font-display); font-weight: 700;
          font-size: clamp(110px, 16vw, 200px);
          color: rgba(255,255,255,.035);
          letter-spacing: -0.04em; line-height: 0.95;
          user-select: none; pointer-events: none;
        }
        .hero-inner {
          position: relative; z-index: 2;
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 56px; align-items: center;
          padding-top: 72px; padding-bottom: 72px;
        }
        .hero-badge {
          display: inline-flex; align-items: center; gap: 8px;
          border: 1px solid rgba(214,46,56,.35); border-radius: var(--r-pill);
          padding: 5px 14px; margin-bottom: 22px;
        }
        .hero-badge-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: var(--me-red); flex-shrink: 0;
        }
        .hero-badge span {
          font-family: var(--font-mono); font-size: 11px;
          letter-spacing: .1em; text-transform: uppercase;
          color: rgba(255,255,255,.55);
        }
        .hero-h1 {
          font-size: clamp(2.2rem, 4.5vw, 3.4rem);
          font-weight: 700; color: #fff; line-height: 1.07;
          letter-spacing: -0.025em; margin-bottom: 20px;
        }
        .hero-sub {
          font-size: 17px; color: var(--gray-300);
          line-height: 1.72; margin-bottom: 32px; max-width: 46ch;
        }
        .hero-ctas { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 44px; }
        .hero-stats {
          display: grid; grid-template-columns: repeat(3, 1fr);
          border: 1px solid rgba(255,255,255,.1); border-radius: var(--r-md);
        }
        .hero-stat {
          padding: 16px 14px; text-align: center;
          border-right: 1px solid rgba(255,255,255,.1);
        }
        .hero-stat:last-child { border-right: none; }
        .hero-stat-n {
          font-family: var(--font-display); font-size: 26px;
          font-weight: 700; color: var(--me-red);
        }
        .hero-stat-l {
          font-family: var(--font-mono); font-size: 10px;
          color: rgba(255,255,255,.4); letter-spacing: .06em; margin-top: 4px;
        }
        /* Trigger card */
        .trigger-card {
          background: rgba(255,255,255,.04);
          border: 1px solid rgba(255,255,255,.1);
          border-radius: var(--r-xl); padding: 26px;
          backdrop-filter: blur(8px);
        }
        .trigger-card-title {
          font-family: var(--font-mono); font-size: 11px;
          letter-spacing: .14em; text-transform: uppercase;
          color: rgba(255,255,255,.4); margin-bottom: 18px;
        }
        .trigger-item {
          display: flex; align-items: center; gap: 12px;
          padding: 11px 14px; margin-bottom: 7px;
          background: rgba(255,255,255,.04);
          border: 1px solid rgba(255,255,255,.07);
          border-radius: var(--r-sm); transition: all .18s;
        }
        .trigger-item:hover {
          border-color: rgba(214,46,56,.4);
          background: rgba(214,46,56,.07);
        }
        .trigger-ico {
          width: 32px; height: 32px; border-radius: var(--r-xs);
          background: rgba(42,42,133,.3);
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .trigger-text { font-size: 13px; color: rgba(255,255,255,.72); flex: 1; }
        @media(max-width: 900px) {
          .hero-inner { grid-template-columns: 1fr !important; gap: 40px; }
        }
      `}</style>
    </section>
  )
}

function WaIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.533 5.859L.054 23.25a.75.75 0 00.917.928l5.593-1.46A11.953 11.953 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.891 0-3.67-.508-5.2-1.395l-.374-.22-3.875 1.011 1.036-3.77-.244-.39A9.944 9.944 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
    </svg>
  )
}
