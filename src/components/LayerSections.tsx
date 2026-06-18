import { layerSections } from '../data/tools';
import type { ThemePalette } from '../themes';
import { ToolIcon } from './Icons';

export default function LayerSections({
  theme,
  onToolClick,
}: {
  theme: ThemePalette;
  onToolClick: (toolId: string) => void;
}) {
  return (
    <>
      <section
        style={{
          maxWidth: 680,
          margin: '0 auto',
          padding: '64px 24px 8px',
          textAlign: 'center',
        }}
      >
        <span
          style={{
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: '#A14996',
          }}
        >
          Reading the map
        </span>
        <h2
          style={{
            fontFamily: 'Gellix,Inter,sans-serif',
            fontWeight: 700,
            fontSize: 'clamp(28px,4vw,38px)',
            margin: '14px 0 0',
            color: theme.textPrimary,
          }}
        >
          Distance is meaning
        </h2>
        <p
          style={{
            fontSize: 17,
            lineHeight: 1.6,
            color: theme.textSecondary,
            margin: '16px 0 0',
          }}
        >
          Zoho sits at the centre as our system of record. Each orbit carries the data one step
          further from the raw source and one step closer to the customer — foundation,
          intelligence, enablement, and the surfaces people actually touch.
        </p>
      </section>

      <div id="layers" />

      {layerSections.map((section, index) => (
        <section
          key={section.label}
          style={{
            maxWidth: 1140,
            margin: '0 auto',
            padding: index === layerSections.length - 1 ? '24px 24px 8px' : '24px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: 14,
              flexWrap: 'wrap',
              marginBottom: 6,
            }}
          >
            <span
              style={{
                fontFamily: 'Gellix,Inter,sans-serif',
                fontWeight: 700,
                fontSize: 14,
                color: section.labelColor,
              }}
            >
              {section.label}
            </span>
            <h3
              style={{
                fontFamily: 'Gellix,Inter,sans-serif',
                fontWeight: 700,
                fontSize: 26,
                margin: 0,
                color: theme.textPrimary,
              }}
            >
              {section.title}
            </h3>
          </div>
          <p
            style={{
              fontSize: 15,
              lineHeight: 1.55,
              color: theme.textSecondary,
              margin: '0 0 20px',
              maxWidth: 620,
            }}
          >
            {section.description}
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill,minmax(248px,1fr))',
              gap: 16,
            }}
          >
            {section.cards.map((card) => (
              <button
                key={card.title}
                type="button"
                onClick={() => onToolClick(card.iconKey)}
                style={{
                  background: theme.cardSurface,
                  border: `1px solid ${theme.cardBorder}`,
                  borderRadius: 10,
                  padding: 20,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: 'border-color .15s ease, transform .15s ease',
                }}
                className="layer-card-btn"
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: section.iconBg,
                    color: section.iconColor,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ToolIcon iconKey={card.iconKey} size={22} />
                </div>
                <h4
                  style={{
                    fontFamily: 'Gellix,Inter,sans-serif',
                    fontWeight: 600,
                    fontSize: 18,
                    margin: 0,
                    color: theme.textPrimary,
                  }}
                >
                  {card.title}
                </h4>
                <p
                  style={{
                    fontSize: 14,
                    lineHeight: 1.5,
                    color: theme.textSecondary,
                    margin: 0,
                  }}
                >
                  {card.description}
                </p>
              </button>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
