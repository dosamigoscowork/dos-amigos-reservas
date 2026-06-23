function IOSStatusBar({ dark = false, time = '9:41' }) {
  const c = dark ? '#fff' : '#000';
  return (
    <div style={{ display: 'flex', gap: 154, alignItems: 'center', justifyContent: 'center', padding: '21px 24px 19px', boxSizing: 'border-box', position: 'relative', zIndex: 20, width: '100%' }}>
      <div style={{ flex: 1, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 1.5 }}>
        <span style={{ fontFamily: '-apple-system, "SF Pro", system-ui', fontWeight: 590, fontSize: 17, lineHeight: '22px', color: c }}>{time}</span>
      </div>
      <div style={{ flex: 1, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, paddingTop: 1, paddingRight: 1 }}>
        <svg width="19" height="12" viewBox="0 0 19 12">
          <rect x="0" y="7.5" width="3.2" height="4.5" rx="0.7" fill={c}/>
          <rect x="4.8" y="5" width="3.2" height="7" rx="0.7" fill={c}/>
          <rect x="9.6" y="2.5" width="3.2" height="9.5" rx="0.7" fill={c}/>
          <rect x="14.4" y="0" width="3.2" height="12" rx="0.7" fill={c}/>
        </svg>
        <svg width="17" height="12" viewBox="0 0 17 12">
          <path d="M8.5 3.2C10.8 3.2 12.9 4.1 14.4 5.6L15.5 4.5C13.7 2.7 11.2 1.5 8.5 1.5C5.8 1.5 3.3 2.7 1.5 4.5L2.6 5.6C4.1 4.1 6.2 3.2 8.5 3.2Z" fill={c}/>
          <path d="M8.5 6.8C9.9 6.8 11.1 7.3 12 8.2L13.1 7.1C11.8 5.9 10.2 5.1 8.5 5.1C6.8 5.1 5.2 5.9 3.9 7.1L5 8.2C5.9 7.3 7.1 6.8 8.5 6.8Z" fill={c}/>
          <circle cx="8.5" cy="10.5" r="1.5" fill={c}/>
        </svg>
        <svg width="27" height="13" viewBox="0 0 27 13">
          <rect x="0.5" y="0.5" width="23" height="12" rx="3.5" stroke={c} strokeOpacity="0.35" fill="none"/>
          <rect x="2" y="2" width="20" height="9" rx="2" fill={c}/>
          <path d="M25 4.5V8.5C25.8 8.2 26.5 7.2 26.5 6.5C26.5 5.8 25.8 4.8 25 4.5Z" fill={c} fillOpacity="0.4"/>
        </svg>
      </div>
    </div>
  );
}

function IOSGlassPill({ children, dark = false, style = {} }) {
  return (
    <div style={{ height: 44, minWidth: 44, borderRadius: 9999, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: dark ? '0 2px 6px rgba(0,0,0,0.35), 0 6px 16px rgba(0,0,0,0.2)' : '0 1px 3px rgba(0,0,0,0.07), 0 3px 10px rgba(0,0,0,0.06)', ...style }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: 9999, backdropFilter: 'blur(12px) saturate(180%)', WebkitBackdropFilter: 'blur(12px) saturate(180%)', background: dark ? 'rgba(120,120,128,0.28)' : 'rgba(255,255,255,0.5)' }} />
      <div style={{ position: 'absolute', inset: 0, borderRadius: 9999, boxShadow: dark ? 'inset 1.5px 1.5px 1px rgba(255,255,255,0.15), inset -1px -1px 1px rgba(255,255,255,0.08)' : 'inset 1.5px 1.5px 1px rgba(255,255,255,0.7), inset -1px -1px 1px rgba(255,255,255,0.4)', border: dark ? '0.5px solid rgba(255,255,255,0.15)' : '0.5px solid rgba(0,0,0,0.06)' }} />
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', padding: '0 4px' }}>{children}</div>
    </div>
  );
}

function IOSNavBar({ title = 'Title', dark = false, trailingIcon = true, onBack, onTrailing }) {
  const muted = dark ? 'rgba(255,255,255,0.6)' : '#404040';
  const text = dark ? '#fff' : '#000';
  const pillIcon = (content, onClick) => (
    <IOSGlassPill dark={dark} style={{ cursor: onClick ? 'pointer' : undefined }} onClick={onClick}>
      <div style={{ width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{content}</div>
    </IOSGlassPill>
  );
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 62, paddingBottom: 10, position: 'relative', zIndex: 5 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px' }}>
        {pillIcon(
          <svg width="12" height="20" viewBox="0 0 12 20" fill="none" style={{ marginLeft: -1 }}>
            <path d="M10 2L2 10l8 8" stroke={muted} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>,
          onBack
        )}
        {trailingIcon && pillIcon(
          <svg width="22" height="6" viewBox="0 0 22 6">
            <circle cx="3" cy="3" r="2.5" fill={muted}/>
            <circle cx="11" cy="3" r="2.5" fill={muted}/>
            <circle cx="19" cy="3" r="2.5" fill={muted}/>
          </svg>,
          onTrailing
        )}
      </div>
      <div style={{ padding: '0 16px', fontFamily: '-apple-system, system-ui', fontSize: 34, fontWeight: 700, lineHeight: '41px', color: text, letterSpacing: 0.4 }}>{title}</div>
    </div>
  );
}

function IOSListRow({ title, detail, icon, chevron = true, isLast = false, dark = false, onClick }) {
  const text = dark ? '#fff' : '#000';
  const sec = dark ? 'rgba(235,235,245,0.6)' : 'rgba(60,60,67,0.6)';
  const ter = dark ? 'rgba(235,235,245,0.3)' : 'rgba(60,60,67,0.3)';
  const sep = dark ? 'rgba(84,84,88,0.65)' : 'rgba(60,60,67,0.12)';
  return (
    <div onClick={onClick} style={{ display: 'flex', alignItems: 'center', minHeight: 52, padding: '0 16px', position: 'relative', fontFamily: '-apple-system, system-ui', fontSize: 17, letterSpacing: -0.43, cursor: onClick ? 'pointer' : undefined }}>
      {icon && <div style={{ width: 30, height: 30, borderRadius: 7, background: icon, marginRight: 12, flexShrink: 0 }} />}
      <div style={{ flex: 1, color: text }}>{title}</div>
      {detail && <span style={{ color: sec, marginRight: 6 }}>{detail}</span>}
      {chevron && (
        <svg width="8" height="14" viewBox="0 0 8 14" style={{ flexShrink: 0 }}>
          <path d="M1 1l6 6-6 6" stroke={ter} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )}
      {!isLast && <div style={{ position: 'absolute', bottom: 0, right: 0, left: icon ? 58 : 16, height: 0.5, background: sep }} />}
    </div>
  );
}

function IOSList({ header, children, dark = false }) {
  const hc = dark ? 'rgba(235,235,245,0.6)' : 'rgba(60,60,67,0.6)';
  const bg = dark ? '#1C1C1E' : '#fff';
  return (
    <div>
      {header && <div style={{ fontFamily: '-apple-system, system-ui', fontSize: 13, color: hc, textTransform: 'uppercase', padding: '8px 36px 6px', letterSpacing: -0.08 }}>{header}</div>}
      <div style={{ background: bg, borderRadius: 26, margin: '0 16px', overflow: 'hidden' }}>{children}</div>
    </div>
  );
}

function IOSDevice({ children, width = 402, height = 874, dark = false, title, keyboard = false }) {
  return (
    <div style={{ width, height, borderRadius: 48, overflow: 'hidden', position: 'relative', background: dark ? '#000' : '#F2F2F7', boxShadow: '0 40px 80px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.12)', fontFamily: '-apple-system, system-ui, sans-serif', WebkitFontSmoothing: 'antialiased' }}>
      <div style={{ position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)', width: 126, height: 37, borderRadius: 24, background: '#000', zIndex: 50 }} />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 }}><IOSStatusBar dark={dark} /></div>
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        {title !== undefined && <IOSNavBar title={title} dark={dark} />}
        <div style={{ flex: 1, overflow: 'auto' }}>{children}</div>
        {keyboard && <IOSKeyboard dark={dark} />}
      </div>
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 60, height: 34, display: 'flex', justifyContent: 'center', alignItems: 'flex-end', paddingBottom: 8, pointerEvents: 'none' }}>
        <div style={{ width: 139, height: 5, borderRadius: 100, background: dark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.25)' }} />
      </div>
    </div>
  );
}

function IOSTabBar({ tabs = [], dark = false }) {
  const text = (active) => active
    ? (dark ? '#fff' : '#007AFF')
    : (dark ? 'rgba(235,235,245,0.5)' : 'rgba(60,60,67,0.5)');
  return (
    <div style={{ position: 'relative', flexShrink: 0, zIndex: 20 }}>
      <div style={{ position: 'absolute', inset: 0, backdropFilter: 'blur(20px) saturate(180%)', WebkitBackdropFilter: 'blur(20px) saturate(180%)', background: dark ? 'rgba(28,28,30,0.72)' : 'rgba(249,249,249,0.94)' }} />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 0.5, background: dark ? 'rgba(84,84,88,0.65)' : 'rgba(60,60,67,0.2)' }} />
      <div style={{ position: 'relative', display: 'flex', paddingBottom: 26 }}>
        {tabs.map((tab, i) => (
          <button key={i} onClick={tab.onClick} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', gap: 4, padding: '10px 4px 0', background: 'none', border: 'none', cursor: 'pointer', position: 'relative' }}>
            <div style={{ position: 'relative', width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', color: text(tab.active) }}>
              {tab.icon}
              {tab.badge > 0 && (
                <div style={{ position: 'absolute', top: -4, right: -6, minWidth: 16, height: 16, borderRadius: 9999, background: '#FF3B30', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px', border: `2px solid ${dark ? '#1C1C1E' : '#F9F9F9'}` }}>
                  <span style={{ fontFamily: '-apple-system, system-ui', fontSize: 10, fontWeight: 700, color: '#fff', lineHeight: 1 }}>{tab.badge > 99 ? '99+' : tab.badge}</span>
                </div>
              )}
            </div>
            <span style={{ fontFamily: '-apple-system, system-ui', fontSize: 10, fontWeight: tab.active ? 500 : 400, color: text(tab.active), letterSpacing: -0.24, lineHeight: '12px' }}>{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function IOSSearchBar({ value = '', onChange, placeholder = 'Search', dark = false, onCancel, focused = false }) {
  const bg = dark ? 'rgba(118,118,128,0.24)' : 'rgba(118,118,128,0.12)';
  const text = dark ? '#fff' : '#000';
  const ph = dark ? 'rgba(235,235,245,0.5)' : 'rgba(60,60,67,0.5)';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 16px' }}>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 6, background: bg, borderRadius: 10, padding: '7px 10px', height: 36 }}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
          <circle cx="6" cy="6" r="4.5" stroke={ph} strokeWidth="1.5"/>
          <path d="M9.5 9.5L13 13" stroke={ph} strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <input
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          style={{ flex: 1, background: 'none', border: 'none', outline: 'none', fontFamily: '-apple-system, system-ui', fontSize: 17, color: text, caretColor: '#007AFF', minWidth: 0 }}
        />
        {value && (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" onClick={() => onChange && onChange({ target: { value: '' } })} style={{ flexShrink: 0, cursor: 'pointer' }}>
            <circle cx="7" cy="7" r="6" fill={ph}/>
            <path d="M5 5l4 4M9 5l-4 4" stroke="#fff" strokeWidth="1.4" strokeLinecap="round"/>
          </svg>
        )}
      </div>
      {(focused || value) && onCancel && (
        <button onClick={onCancel} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: '-apple-system, system-ui', fontSize: 17, color: '#007AFF', flexShrink: 0, padding: 0 }}>Cancel</button>
      )}
    </div>
  );
}

function IOSSegmentedControl({ options = [], value, onChange, dark = false }) {
  const trackBg = dark ? 'rgba(118,118,128,0.24)' : 'rgba(118,118,128,0.12)';
  const activeBg = dark ? 'rgba(255,255,255,0.12)' : '#fff';
  const activeText = dark ? '#fff' : '#000';
  const inactiveText = dark ? 'rgba(235,235,245,0.6)' : 'rgba(60,60,67,0.6)';
  const activeShadow = dark ? '0 1px 4px rgba(0,0,0,0.5)' : '0 1px 4px rgba(0,0,0,0.08), 0 0.5px 1px rgba(0,0,0,0.06)';
  return (
    <div style={{ display: 'flex', background: trackBg, borderRadius: 9, padding: 2, gap: 2 }}>
      {options.map((opt, i) => {
        const active = opt.value !== undefined ? opt.value === value : opt === value;
        const label = opt.label !== undefined ? opt.label : opt;
        const val = opt.value !== undefined ? opt.value : opt;
        return (
          <button key={i} onClick={() => onChange && onChange(val)} style={{ flex: 1, height: 28, borderRadius: 7, background: active ? activeBg : 'transparent', boxShadow: active ? activeShadow : 'none', border: 'none', cursor: 'pointer', fontFamily: '-apple-system, system-ui', fontSize: 13, fontWeight: active ? 590 : 400, color: active ? activeText : inactiveText, letterSpacing: -0.08, transition: 'background 0.15s, color 0.15s' }}>
            {label}
          </button>
        );
      })}
    </div>
  );
}

function IOSButton({ children, variant = 'primary', onClick, disabled = false, fullWidth = false, dark = false, size = 'md' }) {
  const h = size === 'sm' ? 34 : size === 'lg' ? 52 : 44;
  const fs = size === 'sm' ? 15 : size === 'lg' ? 17 : 16;
  const px = size === 'sm' ? 14 : size === 'lg' ? 24 : 20;
  const radius = size === 'sm' ? 8 : 13;

  const variants = {
    primary: {
      background: disabled ? (dark ? 'rgba(99,99,102,0.3)' : 'rgba(60,60,67,0.12)') : '#007AFF',
      color: disabled ? (dark ? 'rgba(235,235,245,0.3)' : 'rgba(60,60,67,0.3)') : '#fff',
      boxShadow: disabled ? 'none' : '0 2px 8px rgba(0,122,255,0.3)',
    },
    secondary: {
      background: dark ? 'rgba(118,118,128,0.2)' : 'rgba(118,118,128,0.12)',
      color: disabled ? (dark ? 'rgba(235,235,245,0.3)' : 'rgba(60,60,67,0.3)') : (dark ? '#fff' : '#000'),
      boxShadow: 'none',
    },
    destructive: {
      background: disabled ? (dark ? 'rgba(99,99,102,0.3)' : 'rgba(60,60,67,0.12)') : 'transparent',
      color: disabled ? (dark ? 'rgba(235,235,245,0.3)' : 'rgba(60,60,67,0.3)') : '#FF3B30',
      boxShadow: 'none',
    },
    glass: {
      background: dark ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.72)',
      color: dark ? '#fff' : '#000',
      boxShadow: dark ? '0 1px 8px rgba(0,0,0,0.3), inset 0 0.5px 0 rgba(255,255,255,0.15)' : '0 1px 4px rgba(0,0,0,0.06), inset 0 0.5px 0 rgba(255,255,255,0.8)',
      backdropFilter: 'blur(12px) saturate(180%)',
    },
  };

  const s = variants[variant] || variants.primary;
  return (
    <button onClick={disabled ? undefined : onClick} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: fullWidth ? '100%' : undefined, height: h, padding: `0 ${px}px`, borderRadius: radius, border: 'none', cursor: disabled ? 'not-allowed' : 'pointer', fontFamily: '-apple-system, system-ui', fontSize: fs, fontWeight: 600, letterSpacing: -0.3, backdropFilter: s.backdropFilter, WebkitBackdropFilter: s.backdropFilter, ...s }}>
      {children}
    </button>
  );
}

function IOSSheet({ open = false, onClose, title, children, dark = false, detent = 'medium' }) {
  if (!open) return null;
  const h = detent === 'large' ? '88%' : detent === 'small' ? '35%' : '60%';
  const bg = dark ? '#1C1C1E' : '#F2F2F7';
  const handleColor = dark ? 'rgba(255,255,255,0.25)' : 'rgba(60,60,67,0.25)';
  const titleColor = dark ? '#fff' : '#000';
  const sepColor = dark ? 'rgba(84,84,88,0.65)' : 'rgba(60,60,67,0.12)';
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 80, display: 'flex', alignItems: 'flex-end' }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(2px)', WebkitBackdropFilter: 'blur(2px)' }} />
      <div style={{ position: 'relative', width: '100%', height: h, background: bg, borderRadius: '20px 20px 0 0', display: 'flex', flexDirection: 'column', boxShadow: '0 -2px 20px rgba(0,0,0,0.15)' }}>
        <div style={{ display: 'flex', justifyContent: 'center', padding: '10px 0 6px', flexShrink: 0 }}>
          <div style={{ width: 36, height: 5, borderRadius: 3, background: handleColor }} />
        </div>
        {title && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '4px 16px 12px', flexShrink: 0, borderBottom: `0.5px solid ${sepColor}` }}>
            <span style={{ fontFamily: '-apple-system, system-ui', fontSize: 17, fontWeight: 600, color: titleColor, letterSpacing: -0.43 }}>{title}</span>
            <button onClick={onClose} style={{ width: 30, height: 30, borderRadius: 15, background: dark ? 'rgba(118,118,128,0.3)' : 'rgba(118,118,128,0.16)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M1 1l8 8M9 1L1 9" stroke={dark ? 'rgba(235,235,245,0.6)' : 'rgba(60,60,67,0.7)'} strokeWidth="1.6" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        )}
        <div style={{ flex: 1, overflow: 'auto', padding: '16px 0' }}>{children}</div>
      </div>
    </div>
  );
}

function IOSKeyboard({ dark = false }) {
  const glyph = dark ? 'rgba(255,255,255,0.7)' : '#595959';
  const sugg  = dark ? 'rgba(255,255,255,0.6)' : '#333';
  const keyBg = dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.85)';
  const icons = {
    shift: <svg width="19" height="17" viewBox="0 0 19 17"><path d="M9.5 1L1 9.5h4.5V16h8V9.5H18L9.5 1z" fill={glyph}/></svg>,
    del:   <svg width="23" height="17" viewBox="0 0 23 17"><path d="M7 1h13a2 2 0 012 2v11a2 2 0 01-2 2H7l-6-7.5L7 1z" fill="none" stroke={glyph} strokeWidth="1.6" strokeLinejoin="round"/><path d="M10 5l7 7M17 5l-7 7" stroke={glyph} strokeWidth="1.6" strokeLinecap="round"/></svg>,
    ret:   <svg width="20" height="14" viewBox="0 0 20 14"><path d="M18 1v6H4m0 0l4-4M4 7l4 4" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  };
  const key = (content, { w, flex, ret, fs = 25, k } = {}) => (
    <div key={k} style={{ height: 42, borderRadius: 8.5, flex: flex ? 1 : undefined, width: w, minWidth: 0, background: ret ? '#08f' : keyBg, boxShadow: '0 1px 0 rgba(0,0,0,0.075)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '-apple-system, "SF Compact", system-ui', fontSize: fs, fontWeight: 458, color: ret ? '#fff' : glyph }}>{content}</div>
  );
  const row = (keys, pad = 0) => (
    <div style={{ display: 'flex', gap: 6.5, justifyContent: 'center', padding: `0 ${pad}px` }}>
      {keys.map(l => key(l, { flex: true, k: l }))}
    </div>
  );
  return (
    <div style={{ position: 'relative', zIndex: 15, borderRadius: 27, overflow: 'hidden', padding: '11px 0 2px', display: 'flex', flexDirection: 'column', alignItems: 'center', boxShadow: dark ? '0 -2px 20px rgba(0,0,0,0.09)' : '0 -1px 6px rgba(0,0,0,0.018), 0 -3px 20px rgba(0,0,0,0.012)' }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: 27, backdropFilter: 'blur(12px) saturate(180%)', WebkitBackdropFilter: 'blur(12px) saturate(180%)', background: dark ? 'rgba(120,120,128,0.14)' : 'rgba(255,255,255,0.25)' }} />
      <div style={{ position: 'absolute', inset: 0, borderRadius: 27, boxShadow: dark ? 'inset 1.5px 1.5px 1px rgba(255,255,255,0.15)' : 'inset 1.5px 1.5px 1px rgba(255,255,255,0.7), inset -1px -1px 1px rgba(255,255,255,0.4)', border: dark ? '0.5px solid rgba(255,255,255,0.15)' : '0.5px solid rgba(0,0,0,0.06)', pointerEvents: 'none' }} />
      <div style={{ display: 'flex', gap: 20, alignItems: 'center', padding: '8px 22px 13px', width: '100%', boxSizing: 'border-box', position: 'relative' }}>
        {['"The"', 'the', 'to'].map((w, i) => (
          <React.Fragment key={i}>
            {i > 0 && <div style={{ width: 1, height: 25, background: '#ccc', opacity: 0.3 }} />}
            <div style={{ flex: 1, textAlign: 'center', fontFamily: '-apple-system, system-ui', fontSize: 17, color: sugg, letterSpacing: -0.43, lineHeight: '22px' }}>{w}</div>
          </React.Fragment>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 13, padding: '0 6.5px', width: '100%', boxSizing: 'border-box', position: 'relative' }}>
        {row(['q','w','e','r','t','y','u','i','o','p'])}
        {row(['a','s','d','f','g','h','j','k','l'], 20)}
        <div style={{ display: 'flex', gap: 14.25, alignItems: 'center' }}>
          {key(icons.shift, { w: 45, k: 'shift' })}
          <div style={{ display: 'flex', gap: 6.5, flex: 1 }}>
            {['z','x','c','v','b','n','m'].map(l => key(l, { flex: true, k: l }))}
          </div>
          {key(icons.del, { w: 45, k: 'del' })}
        </div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          {key('ABC', { w: 92.25, fs: 18, k: 'abc' })}
          {key('', { flex: true, k: 'space' })}
          {key(icons.ret, { w: 92.25, ret: true, k: 'ret' })}
        </div>
      </div>
      <div style={{ height: 56, width: '100%', position: 'relative' }} />
    </div>
  );
}

Object.assign(window, {
  IOSDevice,
  IOSStatusBar,
  IOSNavBar,
  IOSGlassPill,
  IOSList,
  IOSListRow,
  IOSTabBar,
  IOSSearchBar,
  IOSSegmentedControl,
  IOSButton,
  IOSSheet,
  IOSKeyboard,
});
