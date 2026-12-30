import React, { useEffect, useRef, useState } from 'react';

/**
 * Animated number counter that counts up when visible in viewport.
 */
export function AnimatedCounter({ target, suffix = '', duration = 1200 }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let frameId;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };
    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [started, target, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

/**
 * Interactive Career & Impact Trajectory Area Chart (2010 -> Jan 2027)
 */
export function ImpactTrajectoryChart() {
  const milestones = [
    {
      year: '2010',
      label: 'Rajyapuraskar',
      sub: 'State Scouting Honour',
      x: 56,
      y: 205,
      color: '#1A4B8C',
    },
    {
      year: '2013',
      label: 'Rashtrapati Guide',
      sub: 'President Pranab Mukherjee',
      x: 158,
      y: 162,
      color: '#C98A2C',
    },
    {
      year: '2018–22',
      label: 'Computer Educator',
      sub: '3 Schools · B.Sc. IT & MSW',
      x: 266,
      y: 142,
      color: '#2F6B4F',
    },
    {
      year: '2020–25',
      label: 'State Youth Vice Chair',
      sub: 'BSG Gujarat Section',
      x: 374,
      y: 98,
      color: '#1A4B8C',
    },
    {
      year: '2022–Now',
      label: 'SOU Coordinator',
      sub: '100+ Cadets · 4+ Awards',
      x: 482,
      y: 68,
      color: '#C86D3B',
    },
    {
      year: '2026–27',
      label: 'Warden & Nat. Award',
      sub: 'Anushakshi · Jan 2027',
      x: 586,
      y: 42,
      color: '#2F6B4F',
    },
  ];

  const [selected, setSelected] = useState(milestones[1]);

  const pathD =
    'M56,205 C105,190 120,170 158,162 C205,152 225,148 266,142 C315,134 335,112 374,98 C422,82 444,74 482,68 C528,60 555,48 586,42';
  const areaD = `${pathD} L586,232 L56,232 Z`;

  return (
    <div className="card" style={{ padding: '24px' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '12px',
        }}
      >
        <div>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              fontWeight: 600,
              color: 'var(--cobalt)',
              textTransform: 'uppercase',
            }}
          >
            Interactive Growth Graph (Click Any Node)
          </span>
          <h3 style={{ fontSize: '1.28rem', marginTop: '2px' }}>
            16-Year Leadership &amp; Impact Trajectory
          </h3>
        </div>
        <div
          style={{
            background: 'var(--bg-linen)',
            border: '1px solid var(--border-hairline)',
            borderRadius: '10px',
            padding: '8px 14px',
            fontSize: '0.84rem',
          }}
        >
          <strong style={{ color: selected.color }}>{selected.year}:</strong> {selected.label} —{' '}
          <span style={{ color: 'var(--ink-secondary)' }}>{selected.sub}</span>
        </div>
      </div>

      <svg
        viewBox="0 0 640 262"
        role="img"
        aria-label="Career and Leadership Trajectory Graph from 2010 to 2027"
        style={{ width: '100%', height: 'auto', display: 'block' }}
      >
        <defs>
          <linearGradient id="warmAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1A4B8C" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#1A4B8C" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Horizontal grid lines */}
        {[60, 115, 170, 232].map((y) => (
          <line
            key={y}
            x1="32"
            y1={y}
            x2="616"
            y2={y}
            stroke="#E8E0D2"
            strokeDasharray={y === 232 ? undefined : '4 4'}
            strokeWidth="1"
          />
        ))}

        {/* Area & Curve */}
        <path d={areaD} fill="url(#warmAreaGrad)" />
        <path
          d={pathD}
          fill="none"
          stroke="#1A4B8C"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Nodes */}
        {milestones.map((m) => {
          const isSelected = m.year === selected.year;
          return (
            <g
              key={m.year}
              onClick={() => setSelected(m)}
              style={{ cursor: 'pointer' }}
              role="button"
              tabIndex={0}
              aria-label={`${m.year} ${m.label}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelected(m);
                }
              }}
            >
              {isSelected && (
                <circle
                  cx={m.x}
                  cy={m.y}
                  r="16"
                  fill={m.color}
                  opacity="0.18"
                />
              )}
              <circle
                cx={m.x}
                cy={m.y}
                r={isSelected ? 9 : 7}
                fill={isSelected ? m.color : '#FFFFFF'}
                stroke={m.color}
                strokeWidth="3"
              />
              <text
                x={m.x}
                y="250"
                textAnchor="middle"
                fontFamily="JetBrains Mono, monospace"
                fontSize="10.5"
                fontWeight={isSelected ? '700' : '500'}
                fill={isSelected ? m.color : '#55606B'}
              >
                {m.year}
              </text>
              <text
                x={m.x}
                y={m.y - 16}
                textAnchor="middle"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontSize="10"
                fontWeight="700"
                fill="#1C242B"
              >
                {m.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Interactive Social Impact Donut Chart (4 Domains)
 */
export function SocialImpactDonut({ categories, activeId, onSelect }) {
  const counts = categories.map((c) => c.items.length);
  const total = counts.reduce((acc, n) => acc + n, 0);
  const radius = 78;
  const circumference = 2 * Math.PI * radius;

  let cumulativePercent = 0;

  return (
    <div style={{ display: 'grid', placeItems: 'center', position: 'relative' }}>
      <svg
        viewBox="0 0 220 220"
        role="img"
        aria-label="Social Work Initiatives Breakdown Donut Chart"
        style={{ width: '220px', height: '220px', transform: 'rotate(-90deg)' }}
      >
        <circle cx="110" cy="110" r={radius} fill="none" stroke="#EAE2D3" strokeWidth="26" />
        {categories.map((cat) => {
          const fraction = cat.items.length / total;
          const dash = fraction * circumference;
          const offset = -cumulativePercent * circumference;
          cumulativePercent += fraction;
          const isActive = cat.id === activeId;

          return (
            <circle
              key={cat.id}
              cx="110"
              cy="110"
              r={radius}
              fill="none"
              stroke={cat.color}
              strokeWidth={isActive ? '32' : '24'}
              strokeDasharray={`${dash - 3} ${circumference}`}
              strokeDashoffset={offset}
              style={{
                cursor: 'pointer',
                transition: 'stroke-width 0.25s ease, opacity 0.25s ease',
                opacity: isActive ? 1 : 0.72,
              }}
              onClick={() => onSelect(cat.id)}
            />
          );
        })}
      </svg>
      <div
        style={{
          position: 'absolute',
          textAlign: 'center',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            fontFamily: 'Fraunces, Georgia, serif',
            fontSize: '1.85rem',
            fontWeight: 700,
            color: 'var(--ink-primary)',
            lineHeight: 1,
          }}
        >
          {total}
        </div>
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '0.68rem',
            color: 'var(--ink-muted)',
            marginTop: '4px',
          }}
        >
          INITIATIVES
        </div>
      </div>
    </div>
  );
}

/**
 * IT + MSW Interdisciplinary Venn Infographic
 */
export function EducationBridgeVenn() {
  return (
    <svg
      viewBox="0 0 420 210"
      role="img"
      aria-label="Venn diagram combining B.Sc. IT and Master of Social Work"
      style={{ width: '100%', maxWidth: '420px', display: 'block', margin: '0 auto' }}
    >
      <rect width="420" height="210" rx="16" fill="#FAF7F2" />
      <circle cx="148" cy="105" r="76" fill="#EBF1F8" stroke="#1A4B8C" strokeWidth="2.5" opacity="0.9" />
      <circle cx="272" cy="105" r="76" fill="#EAF3EE" stroke="#2F6B4F" strokeWidth="2.5" opacity="0.88" />

      <text
        x="114"
        y="96"
        textAnchor="middle"
        fontFamily="Fraunces, Georgia, serif"
        fontSize="16"
        fontWeight="700"
        fill="#1A4B8C"
      >
        B.Sc. IT
      </text>
      <text
        x="114"
        y="115"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontSize="10"
        fill="#485460"
      >
        Digital &amp; Tech
      </text>

      <text
        x="306"
        y="96"
        textAnchor="middle"
        fontFamily="Fraunces, Georgia, serif"
        fontSize="16"
        fontWeight="700"
        fill="#2F6B4F"
      >
        MSW
      </text>
      <text
        x="306"
        y="115"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontSize="10"
        fill="#485460"
      >
        Social Impact
      </text>

      {/* Intersection */}
      <rect x="172" y="84" width="76" height="42" rx="12" fill="#C86D3B" />
      <text
        x="210"
        y="102"
        textAnchor="middle"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9.5"
        fontWeight="700"
        fill="#FFFFFF"
      >
        MODERN
      </text>
      <text
        x="210"
        y="116"
        textAnchor="middle"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9.5"
        fontWeight="700"
        fill="#FFFFFF"
      >
        EDUCATOR
      </text>
    </svg>
  );
}
