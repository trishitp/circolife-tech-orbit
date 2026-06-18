import type { ThemePalette } from '../themes';
import {
  ring1Nodes,
  ring2Nodes,
  ring3Nodes,
  ring4Nodes,
  tools,
  type OrbitNodeConfig,
} from '../data/tools';
import { ToolIcon, nodeButtonStyle } from './Icons';

interface OrbitMapProps {
  theme: ThemePalette;
  rotate: boolean;
  brisk: boolean;
  showLayerLabels: boolean;
  onNodeClick: (toolId: string) => void;
}

function anim(rotate: boolean, seconds: number, brisk: boolean, reverse = false) {
  if (!rotate) return 'none';
  const duration = Math.round(seconds * (brisk ? 0.5 : 1));
  return `${reverse ? 'spinrev' : 'spin'} ${duration}s linear infinite`;
}

function getLabelStyle(
  config: OrbitNodeConfig,
  theme: ThemePalette,
  showLayerLabels: boolean,
) {
  const topPct = parseFloat(config.top);
  const labelAbove = topPct >= 58;
  const fontSize = config.large ? '10.5px' : '10px';

  return {
    position: 'absolute' as const,
    left: '50%',
    transform: 'translateX(-50%)',
    ...(labelAbove
      ? { bottom: config.size + 5, top: 'auto' as const }
      : { top: config.size + 5 }),
    whiteSpace: 'nowrap' as const,
    fontSize,
    fontWeight: config.large ? 700 : 600,
    color: theme.textPrimary,
    display: showLayerLabels ? ('block' as const) : ('none' as const),
    textShadow: '0 1px 8px rgba(0,0,0,.55)',
    letterSpacing: '-0.02em',
    lineHeight: 1.2,
    pointerEvents: 'none' as const,
  };
}

function OrbitNode({
  config,
  nodeAnim,
  theme,
  showLayerLabels,
  onNodeClick,
  zIndex,
}: {
  config: OrbitNodeConfig;
  nodeAnim: string;
  theme: ThemePalette;
  showLayerLabels: boolean;
  onNodeClick: (toolId: string) => void;
  zIndex: number;
}) {
  const tool = tools[config.toolId];
  if (!tool) return null;

  return (
    <div
      style={{
        position: 'absolute',
        left: config.left,
        top: config.top,
        width: config.size,
        height: config.size,
        transform: 'translate(-50%,-50%)',
        pointerEvents: 'auto',
        zIndex,
      }}
    >
      <div
        data-spin
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transformOrigin: '50% 50%',
          animation: nodeAnim,
        }}
      >
        <button
          type="button"
          data-tool={config.toolId}
          aria-label={tool.name}
          className={config.large ? 'orbit-node-btn-lg' : 'orbit-node-btn'}
          onClick={(e) => {
            e.stopPropagation();
            onNodeClick(config.toolId);
          }}
          style={{
            ...nodeButtonStyle(tool.accent, config.size, config.large),
            position: 'relative',
            zIndex: 1,
          }}
        >
          <ToolIcon
            iconKey={config.toolId}
            size={config.large ? 26 : config.size >= 60 ? 24 : 23}
          />
        </button>
        <div style={getLabelStyle(config, theme, showLayerLabels)}>{tool.name}</div>
      </div>
    </div>
  );
}

function OrbitRing({
  ringAnim,
  nodeAnim,
  nodes,
  theme,
  showLayerLabels,
  onNodeClick,
  zIndex,
}: {
  ringAnim: string;
  nodeAnim: string;
  nodes: OrbitNodeConfig[];
  theme: ThemePalette;
  showLayerLabels: boolean;
  onNodeClick: (toolId: string) => void;
  zIndex: number;
}) {
  return (
    <div
      data-spin
      style={{
        position: 'absolute',
        inset: 0,
        transformOrigin: '50% 50%',
        animation: ringAnim,
        pointerEvents: 'none',
      }}
    >
      {nodes.map((node) => (
        <OrbitNode
          key={node.toolId}
          config={node}
          nodeAnim={nodeAnim}
          theme={theme}
          showLayerLabels={showLayerLabels}
          onNodeClick={onNodeClick}
          zIndex={zIndex}
        />
      ))}
    </div>
  );
}

export default function OrbitMap({
  theme,
  rotate,
  brisk,
  showLayerLabels,
  onNodeClick,
}: OrbitMapProps) {
  return (
    <div
      id="map"
      style={{
        position: 'relative',
        zIndex: 2,
        width: 'min(94vw, 88vh, 920px)',
        aspectRatio: '1',
        margin: '40px auto 48px',
        padding: '0 0 20px',
        overflow: 'visible',
      }}
    >
      {[46, 68, 86, 100].map((size, i) => (
        <div
          key={size}
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: `${size}%`,
            height: `${size}%`,
            transform: 'translate(-50%,-50%)',
            borderRadius: '50%',
            border: `1px solid ${i === 3 ? theme.ringStrokeStrong : theme.ringStroke}`,
            pointerEvents: 'none',
          }}
        />
      ))}

      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: '18%',
          height: '18%',
          transform: 'translate(-50%,-50%)',
          zIndex: 20,
          pointerEvents: 'auto',
        }}
      >
        <div
          data-spin
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '-45%',
            borderRadius: '50%',
            background: `radial-gradient(circle,${theme.coreHalo},transparent 70%)`,
            animation: 'pulseHalo 4.5s ease-in-out infinite',
            pointerEvents: 'none',
          }}
        />
        <button
          type="button"
          data-tool="zoho"
          aria-label="Zoho Suite"
          className="core-node-btn"
          onClick={(e) => {
            e.stopPropagation();
            onNodeClick('zoho');
          }}
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            border: 'none',
            cursor: 'pointer',
            background:
              'radial-gradient(circle at 38% 30%,#FFFFFF 0%,#F6EDF5 54%,#E2C7DE 100%)',
            boxShadow: `0 0 56px ${theme.coreHalo},0 12px 30px rgba(0,0,0,.28)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 3,
            padding: 0,
            transition: 'transform .2s',
            zIndex: 1,
          }}
        >
          <svg width="38%" height="38%" viewBox="0 0 24 24" fill="#A14996" aria-hidden="true">
            <path d="M12 12c-1.8-2.5-3.6-3.8-5.5-3.8a3.8 3.8 0 1 0 0 7.6c1.9 0 3.7-1.3 5.5-3.8zm0 0c1.8 2.5 3.6 3.8 5.5 3.8a3.8 3.8 0 0 0 0-7.6c-1.9 0-3.7 1.3-5.5 3.8z" />
          </svg>
          <span
            style={{
              fontFamily: 'Gellix,Inter,sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(10px,1.35vw,13px)',
              lineHeight: 1.12,
              textAlign: 'center',
              color: '#592853',
              pointerEvents: 'none',
            }}
          >
            Zoho Suite
          </span>
        </button>
      </div>

      <OrbitRing
        ringAnim={anim(rotate, 150, brisk)}
        nodeAnim={anim(rotate, 150, brisk, true)}
        nodes={ring1Nodes}
        theme={theme}
        showLayerLabels={showLayerLabels}
        onNodeClick={onNodeClick}
        zIndex={12}
      />
      <OrbitRing
        ringAnim={anim(rotate, 190, brisk, true)}
        nodeAnim={anim(rotate, 190, brisk)}
        nodes={ring2Nodes}
        theme={theme}
        showLayerLabels={showLayerLabels}
        onNodeClick={onNodeClick}
        zIndex={14}
      />
      <OrbitRing
        ringAnim={anim(rotate, 230, brisk)}
        nodeAnim={anim(rotate, 230, brisk, true)}
        nodes={ring3Nodes}
        theme={theme}
        showLayerLabels={showLayerLabels}
        onNodeClick={onNodeClick}
        zIndex={16}
      />
      <OrbitRing
        ringAnim={anim(rotate, 280, brisk, true)}
        nodeAnim={anim(rotate, 280, brisk)}
        nodes={ring4Nodes}
        theme={theme}
        showLayerLabels={showLayerLabels}
        onNodeClick={onNodeClick}
        zIndex={18}
      />
    </div>
  );
}
