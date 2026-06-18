import type { Tool } from '../data/tools';
import type { ThemePalette } from '../themes';

interface DetailPanelProps {
  tool: Tool | null;
  theme: ThemePalette;
  onClose: () => void;
}

export default function DetailPanel({ tool, theme, onClose }: DetailPanelProps) {
  const open = Boolean(tool);

  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(8,5,12,.45)',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transition: 'opacity .3s ease',
          zIndex: 40,
        }}
      />
      <aside
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          height: '100vh',
          width: 'min(420px,92vw)',
          background: theme.panelBg,
          borderLeft: `1px solid ${theme.panelBorder}`,
          boxShadow: '-24px 0 70px rgba(0,0,0,.30)',
          transform: open ? 'translateX(0)' : 'translateX(115%)',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transition: 'transform .34s cubic-bezier(.2,.7,.2,1),opacity .34s ease',
          zIndex: 50,
          padding: 28,
          overflowY: 'auto',
          color: theme.textPrimary,
        }}
      >
        <button
          type="button"
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 20,
            right: 20,
            width: 36,
            height: 36,
            borderRadius: '50%',
            border: `1px solid ${theme.panelBorder}`,
            background: 'transparent',
            color: theme.textSecondary,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 18,
            lineHeight: 1,
          }}
        >
          ×
        </button>

        {tool && (
          <>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 14,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'Gellix,Inter,sans-serif',
                fontWeight: 700,
                fontSize: 18,
                color: '#FFFFFF',
                background: tool.accent,
                marginTop: 6,
              }}
            >
              {tool.initial}
            </div>
            <div
              style={{
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                color: theme.textMuted,
                marginTop: 22,
              }}
            >
              {tool.layer}
            </div>
            <h2
              style={{
                fontFamily: 'Gellix,Inter,sans-serif',
                fontWeight: 700,
                fontSize: 28,
                margin: '6px 0 0',
                color: theme.textPrimary,
              }}
            >
              {tool.name}
            </h2>
            <p
              style={{
                fontSize: 16,
                lineHeight: 1.6,
                color: theme.textSecondary,
                margin: '16px 0 0',
              }}
            >
              {tool.blurb}
            </p>
            <a
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="panel-open-btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                marginTop: 28,
                background: '#A14996',
                color: '#FDFDFD',
                fontSize: 14,
                fontWeight: 600,
                textDecoration: 'none',
                padding: '13px 22px',
                borderRadius: 9999,
                transition: 'background .15s ease',
              }}
            >
              Open tool <span style={{ fontSize: 16 }}>→</span>
            </a>
            <p
              style={{
                fontSize: 12,
                lineHeight: 1.5,
                color: theme.textMuted,
                margin: '18px 0 0',
              }}
            >
              Link placeholder — point this at the live tool URL when ready.
            </p>
          </>
        )}
      </aside>
    </>
  );
}
