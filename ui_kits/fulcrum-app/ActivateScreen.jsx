// Activate screen — "Activate Agent" with centered orb + Continue
function ActivateScreen({ onContinue }) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '8px 22px 0' }}>
      <div style={{ height: 40 }}/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 44 }}>
        <div style={{ fontSize: 18, color: FS_COLORS.ink, fontWeight: 500 }}>Activate Agent</div>
        <MeshOrb size={220} recipe="aurora"/>
        <button onClick={onContinue} style={{
          padding: '14px 32px', borderRadius: 9999, border: 'none',
          position: 'relative', overflow: 'hidden', cursor: 'pointer',
          color: FS_COLORS.ink, fontFamily: 'Inter Tight, system-ui', fontWeight: 500, fontSize: 15,
        }}>
          <div style={{ position: 'absolute', inset: 0, background: MESH.dawn, filter: 'blur(10px) saturate(1.2)' }}/>
          <div style={{ position: 'absolute', inset: 0, boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.6)', borderRadius: 9999 }}/>
          <span style={{ position: 'relative' }}>Continue</span>
        </button>
      </div>
      <div style={{ textAlign: 'center', fontSize: 11, color: FS_COLORS.ink3, padding: '0 20px 30px', lineHeight: 1.5 }}>
        By tapping 'Continue' and using our app, you're agreeing to<br/>
        our <span style={{ color: FS_COLORS.accent }}>Terms of Service</span> and <span style={{ color: FS_COLORS.accent }}>Privacy Policy</span>
      </div>
    </div>
  );
}

Object.assign(window, { ActivateScreen });
