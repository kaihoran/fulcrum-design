// BottomSheet — scrollable sheet, keeps action buttons visible when keyboard is open.
// The sheet is its own flex column; content scrolls, footer is sticky to the sheet's bottom.
// When `keyboardOpen` is true we simulate the iOS keyboard by reserving space below the footer,
// so the footer remains visible above the keyboard, and the content area stays scrollable.
function BottomSheet({ open, onClose, title, children, footer, keyboardHeight = 0 }) {
  const sheetRef = React.useRef(null);
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 60,
      pointerEvents: open ? 'auto' : 'none',
    }}>
      <div onClick={onClose} style={{
        position: 'absolute', inset: 0,
        background: 'oklch(20% .02 285 / 0.34)',
        backdropFilter: 'blur(6px)',
        opacity: open ? 1 : 0,
        transition: 'opacity 260ms cubic-bezier(.22,1,.36,1)',
      }}/>
      <div ref={sheetRef} style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        maxHeight: '92%',
        display: 'flex', flexDirection: 'column',
        background: FS_COLORS.raised,
        borderTopLeftRadius: 28, borderTopRightRadius: 28,
        border: `1px solid ${FS_COLORS.line}`, borderBottom: 'none',
        boxShadow: '0 -12px 48px oklch(20% .03 290 / 0.18)',
        transform: open ? 'translateY(0)' : 'translateY(100%)',
        transition: 'transform 320ms cubic-bezier(.22,1,.36,1)',
      }}>
        {/* grab handle */}
        <div style={{ display: 'flex', justifyContent: 'center', padding: '10px 0 4px' }}>
          <div style={{ width: 38, height: 4, borderRadius: 9999, background: FS_COLORS.line }}/>
        </div>
        {/* title */}
        {title && (
          <div style={{
            padding: '6px 20px 12px',
            fontFamily: 'Instrument Serif, serif', fontSize: 22, color: FS_COLORS.ink,
            borderBottom: `1px solid ${FS_COLORS.line}`,
          }}>{title}</div>
        )}
        {/* scrollable content — fills whatever height is left after title + footer + keyboard */}
        <div style={{
          flex: 1, minHeight: 0, overflowY: 'auto',
          padding: '16px 20px 20px',
          WebkitOverflowScrolling: 'touch',
        }}>
          {children}
        </div>
        {/* sticky footer — always sits directly above the keyboard */}
        {footer && (
          <div style={{
            padding: '12px 20px calc(14px + env(safe-area-inset-bottom))',
            borderTop: `1px solid ${FS_COLORS.line}`,
            background: FS_COLORS.raised,
            display: 'flex', gap: 10,
          }}>
            {footer}
          </div>
        )}
        {/* simulated keyboard — reserves space so footer stays visible */}
        {keyboardHeight > 0 && (
          <div aria-hidden="true" style={{
            height: keyboardHeight, flex: 'none',
            background: 'oklch(94% .008 300)',
            borderTop: `1px solid ${FS_COLORS.line}`,
            position: 'relative',
          }}>
            {/* fake keyboard rows so it's obvious this is the keyboard */}
            <div style={{ position: 'absolute', inset: 10, display: 'flex', flexDirection: 'column', gap: 6, opacity: 0.55 }}>
              {[10,9,7,4].map((count, row) => (
                <div key={row} style={{ flex: 1, display: 'flex', gap: 5 }}>
                  {Array.from({ length: count }).map((_, k) => (
                    <div key={k} style={{
                      flex: 1, borderRadius: 6,
                      background: 'oklch(100% 0 0)',
                      boxShadow: '0 1px 0 oklch(80% .01 290)',
                    }}/>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
Object.assign(window, { BottomSheet });

// NewTaskSheet — demo of the scrollable + keyboard-aware pattern.
function NewTaskSheet({ open, onClose }) {
  const [kb, setKb] = React.useState(false);
  const [title, setTitle] = React.useState('');
  const [notes, setNotes] = React.useState('');
  const [tag, setTag] = React.useState('personal');
  const tags = [
    { id: 'personal', label: 'Personal', color: 'dawn' },
    { id: 'work', label: 'Work', color: 'aurora' },
    { id: 'home', label: 'Home', color: 'meadow' },
    { id: 'health', label: 'Health', color: 'dawn' },
    { id: 'travel', label: 'Travel', color: 'meadow' },
  ];
  const field = {
    width: '100%', padding: '12px 14px', borderRadius: 14,
    border: `1px solid ${FS_COLORS.line}`, background: FS_COLORS.surface,
    fontFamily: 'Inter Tight, system-ui', fontSize: 14, color: FS_COLORS.ink,
    boxSizing: 'border-box', outline: 'none',
  };
  return (
    <BottomSheet
      open={open} onClose={() => { setKb(false); onClose(); }}
      title="New task" keyboardHeight={kb ? 260 : 0}
      footer={<>
        <button onClick={() => { setKb(false); onClose(); }} style={{
          flex: 1, padding: '12px', borderRadius: 14,
          background: FS_COLORS.sunken, border: `1px solid ${FS_COLORS.line}`,
          color: FS_COLORS.ink2, fontSize: 14, fontFamily: 'Inter Tight, system-ui', cursor: 'pointer',
        }}>Cancel</button>
        <button onClick={() => { setKb(false); onClose(); }} style={{
          flex: 2, padding: '12px', borderRadius: 14, border: 'none',
          background: FS_COLORS.ink, color: FS_COLORS.surface,
          fontSize: 14, fontWeight: 500, fontFamily: 'Inter Tight, system-ui', cursor: 'pointer',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}><MS glyph="check" size={18} wght={400}/>Save task</button>
      </>}
    >
      <label style={{ fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: FS_COLORS.ink3 }}>Title</label>
      <input
        value={title} onChange={e => setTitle(e.target.value)}
        onFocus={() => setKb(true)}
        placeholder="e.g. Draft Q3 narrative"
        style={{ ...field, marginTop: 6 }}
      />
      <div style={{ marginTop: 16, fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: FS_COLORS.ink3 }}>Tag</div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 8 }}>
        {tags.map(t => {
          const active = tag === t.id;
          return (
            <button key={t.id} onClick={() => setTag(t.id)} style={{
              padding: '8px 12px', borderRadius: 9999, cursor: 'pointer',
              border: `1px solid ${active ? FS_COLORS.ink : FS_COLORS.line}`,
              background: active ? FS_COLORS.ink : FS_COLORS.surface,
              color: active ? FS_COLORS.surface : FS_COLORS.ink2,
              fontFamily: 'Inter Tight, system-ui', fontSize: 13,
              display: 'inline-flex', alignItems: 'center', gap: 6,
            }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: MESH[t.color] }}/>
              {t.label}
            </button>
          );
        })}
      </div>
      <div style={{ marginTop: 16, fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: FS_COLORS.ink3 }}>Due</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 6, marginTop: 8 }}>
        {['Today','Tomorrow','This week','Pick date'].map((x, i) => (
          <button key={i} style={{
            padding: '10px 8px', borderRadius: 12, cursor: 'pointer',
            border: `1px solid ${FS_COLORS.line}`,
            background: i === 0 ? FS_COLORS.ink : FS_COLORS.surface,
            color: i === 0 ? FS_COLORS.surface : FS_COLORS.ink2,
            fontSize: 12, fontFamily: 'Inter Tight, system-ui',
          }}>{x}</button>
        ))}
      </div>
      <div style={{ marginTop: 16, fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: FS_COLORS.ink3 }}>Time (optional)</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 6, marginTop: 8 }}>
        {['Morning','Afternoon','Evening','Specific'].map((x, i) => (
          <button key={i} style={{
            padding: '10px 8px', borderRadius: 12, cursor: 'pointer',
            border: `1px solid ${FS_COLORS.line}`,
            background: FS_COLORS.surface, color: FS_COLORS.ink2,
            fontSize: 12, fontFamily: 'Inter Tight, system-ui',
          }}>{x}</button>
        ))}
      </div>
      <div style={{ marginTop: 16, fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: FS_COLORS.ink3 }}>Notes</div>
      <textarea
        value={notes} onChange={e => setNotes(e.target.value)}
        onFocus={() => setKb(true)}
        placeholder="Anything else worth remembering?"
        rows={3}
        style={{ ...field, marginTop: 6, resize: 'none' }}
      />
      {/* keyboard toggle (because this is a mockup — real app uses the OS keyboard) */}
      <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 10, paddingTop: 14, borderTop: `1px dashed ${FS_COLORS.line}` }}>
        <button onClick={() => setKb(k => !k)} style={{
          padding: '8px 12px', borderRadius: 9999, cursor: 'pointer',
          border: `1px solid ${FS_COLORS.line}`, background: FS_COLORS.sunken,
          color: FS_COLORS.ink2, fontSize: 12, fontFamily: 'Inter Tight, system-ui',
          display: 'inline-flex', alignItems: 'center', gap: 6,
        }}><MS glyph="keyboard" size={16}/>{kb ? 'Hide keyboard' : 'Show keyboard'}</button>
        <span style={{ fontSize: 11, color: FS_COLORS.ink3 }}>
          Sheet stays scrollable, Save + Cancel remain visible above the keyboard.
        </span>
      </div>
    </BottomSheet>
  );
}
Object.assign(window, { NewTaskSheet });
