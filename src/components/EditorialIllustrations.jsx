import React from 'react';

/**
 * Interactive 5-axis All-Rounder Compass Infographic with animated outer ring.
 */
export function AllRounderRadarSVG({ activeId, onSelect }) {
  const nodes = [
    { id: 'scouting', label: 'Scouting', x: 200, y: 52, color: '#1A4B8C' },
    { id: 'education', label: 'IT + MSW', x: 342, y: 155, color: '#2F6B4F' },
    { id: 'social', label: 'Social Work', x: 288, y: 318, color: '#C86D3B' },
    { id: 'theatre', label: 'Theatre', x: 112, y: 318, color: '#C98A2C' },
    { id: 'governance', label: 'Governance', x: 58, y: 155, color: '#1A4B8C' },
  ];

  const outerPolygon = nodes.map((n) => `${n.x},${n.y}`).join(' ');
  const midPolygon = '200,98 298,170 260,285 140,285 102,170';
  const innerPolygon = '200,145 254,185 233,248 167,248 146,185';

  return (
    <svg
      viewBox="0 0 400 380"
      role="img"
      aria-label="Five-pillar All-Rounder Compass Infographic"
      style={{ width: '100%', maxWidth: '390px', display: 'block', margin: '0 auto' }}
    >
      {/* Slowly rotating outer dashed compass ring */}
      <circle
        cx="200"
        cy="198"
        r="156"
        fill="#FAF7F2"
        stroke="#D8CEBC"
        strokeWidth="1.5"
        strokeDasharray="6 6"
        className="anim-spin-slow"
      />
      <polygon points={outerPolygon} fill="rgba(26, 75, 140, 0.06)" stroke="#CEC3B0" strokeWidth="1.5" />
      <polygon points={midPolygon} fill="rgba(200, 109, 59, 0.07)" stroke="#DDD3C2" strokeWidth="1" />
      <polygon points={innerPolygon} fill="rgba(47, 107, 79, 0.08)" stroke="#DDD3C2" strokeWidth="1" />

      {nodes.map((node) => {
        const isActive = node.id === activeId;
        return (
          <line
            key={`spoke-${node.id}`}
            x1="200"
            y1="198"
            x2={node.x}
            y2={node.y}
            stroke={isActive ? node.color : '#D8CEBC'}
            strokeWidth={isActive ? '3' : '1.25'}
          />
        );
      })}

      <circle cx="200" cy="198" r="42" fill="#FFFFFF" stroke="#1A4B8C" strokeWidth="2.5" />
      <text
        x="200"
        y="194"
        textAnchor="middle"
        fontFamily="Fraunces, Georgia, serif"
        fontSize="14"
        fontWeight="700"
        fill="#1C242B"
      >
        7+ Yrs
      </text>
      <text
        x="200"
        y="212"
        textAnchor="middle"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9"
        fontWeight="600"
        fill="#1A4B8C"
      >
        ALL-ROUNDER
      </text>

      {nodes.map((node) => {
        const isActive = node.id === activeId;
        return (
          <g
            key={node.id}
            onClick={() => onSelect(node.id)}
            style={{ cursor: 'pointer' }}
            role="button"
            tabIndex={0}
            aria-label={`Select ${node.label}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelect(node.id);
              }
            }}
          >
            {isActive && (
              <circle cx={node.x} cy={node.y} r="32" fill={node.color} opacity="0.14" />
            )}
            <circle
              cx={node.x}
              cy={node.y}
              r={isActive ? 25 : 20}
              fill={isActive ? node.color : '#FFFFFF'}
              stroke={node.color}
              strokeWidth="2.5"
              style={{ transition: 'r 0.2s ease, fill 0.2s ease' }}
            />
            <circle cx={node.x} cy={node.y} r="5" fill={isActive ? '#FFFFFF' : node.color} />
            <rect
              x={node.x - 44}
              y={node.y + (node.y < 100 ? -44 : 28)}
              width="88"
              height="22"
              rx="11"
              fill={isActive ? '#1C242B' : '#FFFFFF'}
              stroke={isActive ? '#1C242B' : '#E3DBCD'}
            />
            <text
              x={node.x}
              y={node.y + (node.y < 100 ? -29 : 43)}
              textAnchor="middle"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontSize="10.5"
              fontWeight="600"
              fill={isActive ? '#FFFFFF' : '#1C242B'}
            >
              {node.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Animated Scouting & Guides Editorial Illustration
 */
export function ScoutingEmblemIllustration() {
  return (
    <svg
      viewBox="0 0 440 300"
      role="img"
      aria-label="Animated illustration of scouting compass, camp tent, and laurel"
      style={{ width: '100%', height: 'auto', display: 'block' }}
    >
      <rect width="440" height="300" rx="18" fill="#FAF7F2" />
      <circle cx="320" cy="80" r="42" fill="#FBF4E6" stroke="#C98A2C" strokeWidth="1.5" />
      <circle cx="320" cy="80" r="24" fill="#C98A2C" opacity="0.85" />
      <path d="M40 232 Q220 204 400 232 L400 276 L40 276 Z" fill="#EAF3EE" />
      <path d="M40 232 Q220 204 400 232" fill="none" stroke="#2F6B4F" strokeWidth="2" />

      {/* Camp Tent */}
      <polygon points="88,228 168,120 248,228" fill="#FFFFFF" stroke="#1A4B8C" strokeWidth="2.5" />
      <polygon points="168,120 248,228 202,228" fill="#EBF1F8" />
      <polygon points="150,228 168,176 186,228" fill="#1A4B8C" />
      <line x1="168" y1="100" x2="168" y2="120" stroke="#1C242B" strokeWidth="2.5" />
      <polygon points="168,100 194,108 168,116" fill="#C86D3B" />

      {/* Animated Brass Compass */}
      <circle cx="310" cy="188" r="52" fill="#FFFFFF" stroke="#1A4B8C" strokeWidth="3" />
      <circle cx="310" cy="188" r="42" fill="#FAF7F2" stroke="#C98A2C" strokeWidth="1.5" strokeDasharray="3 3" />
      <g className="anim-compass-needle">
        <polygon points="310,152 320,188 310,196 300,188" fill="#C86D3B" />
        <polygon points="310,224 320,188 310,180 300,188" fill="#1A4B8C" />
      </g>
      <circle cx="310" cy="188" r="5" fill="#FFFFFF" stroke="#1C242B" strokeWidth="2" />

      <rect x="64" y="48" width="132" height="32" rx="16" fill="#1A4B8C" />
      <text
        x="130"
        y="68"
        textAnchor="middle"
        fontFamily="JetBrains Mono, monospace"
        fontSize="10.5"
        fontWeight="600"
        fill="#FFFFFF"
      >
        SERVICE &amp; DUTY
      </text>
    </svg>
  );
}

/**
 * Animated Rural Innovation Illustration (Hovering Khet Viman Drone)
 */
export function RuralInnovationIllustration() {
  return (
    <svg
      viewBox="0 0 440 280"
      role="img"
      aria-label="Animated illustration of Khet Viman agricultural drone over Dodar fields"
      style={{ width: '100%', height: 'auto', display: 'block' }}
    >
      <rect width="440" height="280" rx="18" fill="#FAF7F2" />
      <path d="M24 206 Q150 168 416 200 L416 260 L24 260 Z" fill="#EAF3EE" />
      <path d="M24 234 Q220 198 416 230 L416 260 L24 260 Z" fill="#D5E8DC" />
      <path d="M24 206 Q150 168 416 200" fill="none" stroke="#2F6B4F" strokeWidth="2" />

      <rect x="78" y="162" width="8" height="44" rx="4" fill="#8C5A3C" />
      <circle cx="82" cy="148" r="24" fill="#2F6B4F" />
      <circle cx="66" cy="158" r="16" fill="#3E8262" />
      <circle cx="98" cy="158" r="16" fill="#3E8262" />

      {/* Hovering Khet Viman Drone */}
      <g className="anim-drone">
        <line x1="-58" y1="16" x2="58" y2="16" stroke="#1C242B" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="-58" y1="8" x2="-58" y2="18" stroke="#1C242B" strokeWidth="3" />
        <line x1="58" y1="8" x2="58" y2="18" stroke="#1C242B" strokeWidth="3" />
        <ellipse cx="-58" cy="6" rx="26" ry="4" fill="#C86D3B" opacity="0.8" />
        <ellipse cx="58" cy="6" rx="26" ry="4" fill="#C86D3B" opacity="0.8" />
        <rect x="-24" y="8" width="48" height="22" rx="10" fill="#1A4B8C" />
        <circle cx="0" cy="34" r="6" fill="#C98A2C" />
        <path d="M-18 48 Q0 58 18 48" fill="none" stroke="#1A4B8C" strokeWidth="1.8" strokeDasharray="3 3" />
        <path d="M-30 58 Q0 72 30 58" fill="none" stroke="#1A4B8C" strokeWidth="1.5" strokeDasharray="3 3" />
      </g>

      <rect x="276" y="206" width="124" height="32" rx="16" fill="#FFFFFF" stroke="#2F6B4F" strokeWidth="1.5" />
      <text
        x="338"
        y="226"
        textAnchor="middle"
        fontFamily="JetBrains Mono, monospace"
        fontSize="10"
        fontWeight="600"
        fill="#2F6B4F"
      >
        DODAR &amp; DAVEDI
      </text>
    </svg>
  );
}

/**
 * Theatre, Rangmanch & Cultural Mentorship Illustration
 */
export function TheatreStageIllustration() {
  return (
    <svg
      viewBox="0 0 440 270"
      role="img"
      aria-label="Illustration of theatre stage curtains, spotlight, and drama masks"
      style={{ width: '100%', height: 'auto', display: 'block' }}
    >
      <rect width="440" height="270" rx="18" fill="#FAF7F2" />
      <polygon points="220,28 106,226 334,226" fill="#FBF4E6" />
      <ellipse cx="220" cy="226" rx="114" ry="14" fill="#F4E2BE" />

      <path d="M24 22 L110 22 Q82 126 102 232 L24 232 Z" fill="#C86D3B" />
      <path d="M416 22 L330 22 Q358 126 338 232 L416 232 Z" fill="#C86D3B" />
      <rect x="24" y="226" width="392" height="16" rx="4" fill="#1C242B" />

      <g transform="translate(178, 112)">
        <path
          d="M0 0 C0 -8 56 -8 56 0 L52 44 C48 64 28 74 28 74 C28 74 8 64 4 44 Z"
          fill="#FFFFFF"
          stroke="#1A4B8C"
          strokeWidth="2.5"
        />
        <circle cx="18" cy="24" r="3.5" fill="#1A4B8C" />
        <circle cx="38" cy="24" r="3.5" fill="#1A4B8C" />
        <path d="M16 44 Q28 56 40 44" fill="none" stroke="#C86D3B" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <g transform="translate(216, 130)">
        <path
          d="M0 0 C0 -8 56 -8 56 0 L52 44 C48 64 28 74 28 74 C28 74 8 64 4 44 Z"
          fill="#1A4B8C"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <circle cx="18" cy="24" r="3.5" fill="#FFFFFF" />
        <circle cx="38" cy="24" r="3.5" fill="#FFFFFF" />
        <path d="M18 50 Q28 40 38 50" fill="none" stroke="#FBF4E6" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      <circle cx="220" cy="26" r="10" fill="#C98A2C" />
    </svg>
  );
}
