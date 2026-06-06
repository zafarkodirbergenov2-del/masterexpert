const PATHS = {
  report:     <><rect x="5" y="3" width="14" height="18"/><path d="M8 8h8M8 12h8M8 16h5"/></>,
  scales:     <><path d="M12 3v17M5 20h14"/><path d="M12 6 5 9l-2 4h8l-2-4M12 6l7 3 2 4h-8l2-4"/></>,
  building:   <><rect x="5" y="3" width="14" height="18"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h6v6"/></>,
  car:        <><path d="M3 13l2-6h14l2 6v5h-3v-2H6v2H3z"/><circle cx="7.5" cy="16" r="1.4"/><circle cx="16.5" cy="16" r="1.4"/></>,
  growth:     <><path d="M4 4v16h16"/><path d="M7 15l4-5 3 3 5-7"/><path d="M19 6h-4M19 6v4"/></>,
  shield:     <><path d="M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6z"/><path d="M9 12l2.2 2.2L15 10"/></>,
  search:     <><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/></>,
  calculator: <><rect x="5" y="3" width="14" height="18"/><path d="M8 7h8M8 11h.01M12 11h.01M16 11h.01M8 14h.01M12 14h.01M16 14v4M8 18h4"/></>,
  handshake:  <><path d="M3 8l4-2 5 3 5-3 4 2v7l-4 1-4-4M12 9l-3 3 2 2 3-2"/></>,
  coins:      <><ellipse cx="9" cy="7" rx="5" ry="2.5"/><path d="M4 7v5c0 1.4 2.2 2.5 5 2.5"/><ellipse cx="15" cy="14" rx="5" ry="2.5"/><path d="M10 14v3c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-3"/></>,
  award:      <><circle cx="12" cy="9" r="6"/><path d="M9 9l2 2 4-4"/><path d="M9 14l-2 7 5-3 5 3-2-7"/></>,
  briefcase:  <><rect x="3" y="7" width="18" height="13"/><path d="M8 7V4h8v3M3 13h18"/></>,
  clock:      <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/></>,
  location:   <><path d="M12 21c5-5 7-8 7-11a7 7 0 1 0-14 0c0 3 2 6 7 11z"/><circle cx="12" cy="10" r="2.5"/></>,
  phone:      <><path d="M5 3h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4c0 1-1 2-2 2C11 23 1 13 1 5c0-1 1-2 2-2z"/></>,
  mail:       <><rect x="3" y="5" width="18" height="14"/><path d="M3 6l9 7 9-7"/></>,
  user:       <><circle cx="12" cy="8" r="4"/><path d="M5 21c0-4 3-6 7-6s7 2 7 6"/></>,
  gavel:      <><path d="M14 3l7 7-3 3-7-7zM12.5 6.5l-8 8 3 3 8-8M3 21h8"/></>,
  percent:    <><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/><path d="M19 5L5 19"/></>,
  calendar:   <><rect x="4" y="5" width="16" height="16"/><path d="M4 9h16M8 3v4M16 3v4M8 13h2M14 13h2M8 17h2M14 17h2"/></>,
  download:   <><path d="M12 3v12M7 11l5 5 5-5M4 20h16"/></>,
  arrow:      <><path d="M4 12h15M13 6l6 6-6 6"/></>,
  layers:     <><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5M3 18l9 5 9-5" opacity=".55"/></>,
  check:      <><path d="M4 7v14h16V3H8M9 12l2.5 2.5L17 9"/></>,
  bank:       <><path d="M3 9l9-6 9 6H3z"/><path d="M5 9v8M10 9v8M14 9v8M19 9v8M3 21h18"/></>,
  docStamp:   <><rect x="5" y="3" width="14" height="18"/><path d="M8 8h6M8 12h6"/><circle cx="14.5" cy="16.5" r="2.5"/></>,
  menu:       <><path d="M3 6h18M3 12h18M3 18h18"/></>,
  close:      <><path d="M18 6L6 18M6 6l12 12"/></>,
  plus:       <><path d="M12 5v14M5 12h14"/></>,
}

export default function Icon({ name, size = 24, color = 'currentColor', style = {} }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size} height={size}
      fill="none" stroke={color}
      strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter"
      style={{ flexShrink: 0, ...style }}
    >
      {PATHS[name] || null}
    </svg>
  )
}
