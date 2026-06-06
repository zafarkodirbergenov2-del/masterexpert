import Icon from './Icon'
const TEAM = [
  { init:'ZA', name:'Zafar Abdullayev',   role:'Rahbar baholovchi, kompaniya asoschisi', certs:["Ko'chmas mulk","Biznes baholash","TEO / BP","10+ yil tajriba"], grad:'linear-gradient(135deg,#1E1E60,#2A2A85)' },
  { init:'MT', name:'Mutaxassis 2',        role:"Ko'chmas mulk va yer uchastkasi",         certs:["Ko'chmas mulk","Yer uchastkasi","7+ yil tajriba"],              grad:'linear-gradient(135deg,#1A2F4A,#2A4A6B)' },
  { init:'SM', name:'Mutaxassis 3',        role:'Jihozlar va sanoat aktivlari',            certs:["Mashina-jihozlar","IFRS","5+ yil tajriba"],                      grad:'linear-gradient(135deg,#2A1A0D,#4A3020)' },
]
export default function Team() {
  return (
    <section className="sec" id="team">
      <div className="container">
        <div className="th fade" data-fade>
          <div className="eyebrow">Jamoa</div>
          <h2 style={{ fontSize:'clamp(1.9rem,4vw,2.5rem)', marginBottom:12 }}>Sizning mulkingizni baholovchi mutaxassislar</h2>
          <p style={{ fontSize:'1.05rem', color:'var(--gray-600)', maxWidth:'52ch', lineHeight:1.65 }}>
            Har bir baholovchi — davlat sertifikatiga ega, assotsiatsiya a&apos;zosi va kamida 5 yillik tajribaga ega.
          </p>
        </div>
        <div className="team-grid">
          {TEAM.map((m, i) => (
            <div key={m.name} className="team-card fade" data-fade data-delay={String(i * 100)}>
              <div className="team-photo" style={{ background: m.grad }}>
                <span className="team-init">{m.init}</span>
                <div className="team-ico-bg"><Icon name="layers" size={44} color="rgba(255,255,255,.12)" /></div>
              </div>
              <div className="team-body">
                <div className="team-name">{m.name}</div>
                <div className="team-role">{m.role}</div>
                <div className="team-certs">
                  {m.certs.map(c => <span key={c} className="badge badge-indigo">{c}</span>)}
                </div>
                <div className="team-foot">
                  <span className="team-cert-tag">
                    <Icon name="shield" size={13} color="var(--success)" /> Sertifikatlangan
                  </span>
                  <a href="#contact" className="team-cta">
                    Murojaat <Icon name="arrow" size={13} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        .th { margin-bottom: 52px; }
        .team-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 22px; }
        .team-card { border: 1px solid var(--border); border-radius: var(--r-xl); overflow: hidden; background: #fff; transition: all .25s; }
        .team-card:hover { box-shadow: var(--sh-3); transform: translateY(-4px); border-color: transparent; }
        .team-photo { height: 210px; position: relative; display: flex; align-items: center; justify-content: center; }
        .team-init { font-family: var(--font-display); font-weight: 700; font-size: 52px; color: rgba(255,255,255,.2); letter-spacing: .04em; position: relative; z-index: 1; }
        .team-ico-bg { position: absolute; bottom: 12px; right: 14px; opacity: .6; }
        .team-body { padding: 20px 22px; }
        .team-name { font-size: 18px; font-weight: 600; margin-bottom: 4px; }
        .team-role { font-size: 13px; color: var(--gray-500); margin-bottom: 14px; }
        .team-certs { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 16px; }
        .team-foot { display: flex; align-items: center; justify-content: space-between; padding-top: 14px; border-top: 1px solid var(--border); }
        .team-cert-tag { display: flex; align-items: center; gap: 5px; font-size: 12px; color: var(--success); font-weight: 600; }
        .team-cta { display: flex; align-items: center; gap: 5px; font-size: 13px; font-weight: 600; color: var(--me-indigo); }
        .team-cta:hover { color: var(--me-red); }
        @media(max-width:900px) { .team-grid { grid-template-columns: 1fr 1fr !important; } }
        @media(max-width:580px) { .team-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
