import { useMemo, useState } from 'react';
import { legendItems, tools } from '../data/tools';
import { useArrivalSound } from '../hooks/useArrivalSound';
import { getPalette, type ThemeName } from '../themes';
import DetailPanel from './DetailPanel';
import { CircolifeLogo } from './Icons';
import LayerSections from './LayerSections';
import OrbitMap from './OrbitMap';
import StarsBackground from './StarsBackground';

export interface TechOrbitLandingProps {
  theme?: ThemeName;
  rotate?: boolean;
  showLayerLabels?: boolean;
  orbitSpeed?: 'calm' | 'brisk';
}

export default function TechOrbitLanding({
  theme: themeName = 'cosmic',
  rotate = true,
  showLayerLabels = true,
  orbitSpeed = 'calm',
}: TechOrbitLandingProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const theme = useMemo(() => getPalette(themeName), [themeName]);
  const selectedTool = selected ? tools[selected] ?? null : null;
  const brisk = orbitSpeed === 'brisk';

  useArrivalSound();

  return (
    <div
      data-screen-label="Tech orbit landing"
      style={{
        fontFamily: 'Inter,system-ui,sans-serif',
        letterSpacing: '-0.02em',
        background: theme.pageBg,
        color: theme.textPrimary,
        minHeight: '100vh',
        width: '100%',
        overflowX: 'hidden',
        transition: 'background .4s ease,color .4s ease',
      }}
    >
      <StarsBackground theme={theme} />

      <nav
        style={{
          position: 'relative',
          zIndex: 30,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          padding: '18px 32px',
          borderBottom: `1px solid ${theme.navBorder}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <CircolifeLogo />
          <span
            style={{
              fontFamily: 'Gellix,Inter,sans-serif',
              fontWeight: 700,
              fontSize: 19,
              color: theme.textPrimary,
            }}
          >
            Circolife
          </span>
          <span
            style={{
              width: 1,
              height: 18,
              background: theme.navBorder,
              display: 'inline-block',
            }}
          />
          <span
            style={{
              fontFamily: 'Gellix,Inter,sans-serif',
              fontWeight: 500,
              fontSize: 19,
              color: '#A14996',
            }}
          >
            Tech
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <a
            href="#map"
            style={{
              fontSize: 14,
              fontWeight: 500,
              color: theme.textSecondary,
              textDecoration: 'none',
            }}
          >
            The map
          </a>
          <a
            href="#layers"
            style={{
              fontSize: 14,
              fontWeight: 500,
              color: theme.textSecondary,
              textDecoration: 'none',
            }}
          >
            Layers
          </a>
          <span
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: theme.chipText,
              background: theme.chipBg,
              padding: '7px 12px',
              borderRadius: 9999,
            }}
          >
            tech.circolife.org
          </span>
        </div>
      </nav>

      <section style={{ position: 'relative', padding: '52px 24px 56px', overflow: 'visible' }}>
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            maxWidth: 820,
            margin: '0 auto',
            textAlign: 'center',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              color: theme.chipText,
              background: theme.chipBg,
              padding: '8px 14px',
              borderRadius: 9999,
            }}
          >
            Internal &amp; external tooling
          </span>
          <h1
            style={{
              fontFamily: 'Gellix,Inter,sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(38px,6vw,66px)',
              lineHeight: 1.04,
              margin: '22px 0 0',
              color: theme.textPrimary,
            }}
          >
            The Circolife tech galaxy
          </h1>
          <p
            style={{
              fontSize: 'clamp(16px,2.2vw,19px)',
              lineHeight: 1.5,
              color: theme.textSecondary,
              maxWidth: 600,
              margin: '18px auto 0',
            }}
          >
            Every tool we have built, in orbit around one source of truth. The closer to the core,
            the closer to the data — the further out, the closer to you.
          </p>
        </div>

        <OrbitMap
          theme={theme}
          rotate={rotate}
          brisk={brisk}
          showLayerLabels={showLayerLabels}
          onNodeClick={setSelected}
        />

        <div
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px 22px',
            justifyContent: 'center',
            marginTop: 52,
          }}
        >
          {legendItems.map((item) => (
            <div
              key={item.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 13,
                fontWeight: 600,
                color: theme.textSecondary,
              }}
            >
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  background: item.color,
                }}
              />
              {item.label}
            </div>
          ))}
        </div>
      </section>

      <LayerSections theme={theme} onToolClick={setSelected} />

      <footer
        style={{
          borderTop: `1px solid ${theme.navBorder}`,
          marginTop: 48,
          padding: 32,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <CircolifeLogo size={22} />
          <span
            style={{
              fontFamily: 'Gellix,Inter,sans-serif',
              fontWeight: 600,
              fontSize: 15,
              color: theme.textPrimary,
            }}
          >
            Circolife Tech
          </span>
        </div>
        <span style={{ fontSize: 13, color: theme.textMuted }}>
          One source of truth · 12 tools · 4 orbits · tech.circolife.org
        </span>
      </footer>

      <DetailPanel tool={selectedTool} theme={theme} onClose={() => setSelected(null)} />
    </div>
  );
}
