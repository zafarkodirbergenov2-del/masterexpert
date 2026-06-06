import Icon from './Icon'
const ITEMS = [
  { icon: 'award',    text: "O'zbekiston Baholovchilar Assotsiatsiyasi a'zosi" },
  { icon: 'check',    text: 'Davlat litsenziyasi mavjud' },
  { icon: 'bank',     text: '25+ bank qabul qiladi' },
  { icon: 'shield',   text: 'ISO 9001:2015 sertifikat' },
  { icon: 'clock',    text: '3 ish kunida tayyor' },
]
export default function TrustBar() {
  return (
    <div className="tb-wrap">
      <div className="container tb-inner">
        {ITEMS.map((item, i) => (
          <div key={i} className="tb-row">
            <div className="tb-item">
              <div className="tb-ico">
                <Icon name={item.icon} size={14} color="var(--me-red)" />
              </div>
              <span className="tb-text">{item.text}</span>
            </div>
            {i < ITEMS.length - 1 && <div className="tb-div" />}
          </div>
        ))}
      </div>
      <style jsx>{`
        .tb-wrap { background: #0e1013; border-bottom: 1px solid rgba(255,255,255,.07); }
        .tb-inner { display: flex; align-items: center; flex-wrap: wrap; padding: 12px 24px; gap: 0; }
        .tb-row { display: flex; align-items: center; }
        .tb-item { display: flex; align-items: center; gap: 8px; padding: 4px 16px 4px 0; }
        .tb-ico { width: 26px; height: 26px; border-radius: 50%; background: rgba(214,46,56,.12); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .tb-text { font-family: var(--font-mono); font-size: 11px; color: rgba(255,255,255,.52); letter-spacing: .03em; white-space: nowrap; }
        .tb-div { width: 1px; height: 18px; background: rgba(255,255,255,.1); margin-right: 16px; flex-shrink: 0; }
        @media(max-width: 900px) { .tb-inner { gap: 8px 0; } .tb-div { display: none; } }
      `}</style>
    </div>
  )
}
