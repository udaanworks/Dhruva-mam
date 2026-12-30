import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Compass,
  Drama,
  GraduationCap,
  HeartHandshake,
  Leaf,
  Menu,
  ShieldCheck,
  Sparkles,
  Sprout,
  Stethoscope,
  X,
  ArrowUpRight,
  Calendar,
  MapPin,
  CheckCircle2,
  Mic,
  Building2,
  Users,
  Linkedin,
} from 'lucide-react';
import {
  profile,
  allRounderPillars,
  educationAndTeaching,
  awards,
  socialImpactCategories,
  leadershipRoles,
  convocationRoles,
  culturalHighlights,
  studentWelfareHighlights,
  futureGoals,
  archiveSections,
} from './data/portfolioData';
import {
  AllRounderRadarSVG,
  ScoutingEmblemIllustration,
  RuralInnovationIllustration,
  TheatreStageIllustration,
} from './components/EditorialIllustrations';
import {
  AnimatedCounter,
  ImpactTrajectoryChart,
  SocialImpactDonut,
  EducationBridgeVenn,
} from './components/VisualCharts';

const pillarIcons = {
  scouting: Compass,
  education: GraduationCap,
  social: HeartHandshake,
  theatre: Drama,
  governance: ShieldCheck,
};

const pillarScores = {
  scouting: 96,
  education: 90,
  social: 95,
  theatre: 88,
  governance: 92,
};

const impactIcons = {
  health: Stethoscope,
  environment: Leaf,
  welfare: HeartHandshake,
  rural: Sprout,
};

const marqueeRoles = [
  'Rashtrapati Guide Awardee (2013)',
  'BSG Cell Coordinator · Silver Oak University',
  '100+ Cadets Mentored',
  'Khet Viman Rural Drone Outreach',
  'Rangmanch & Junoon Theatre Mentor',
  'Convocation Procession Head (2025)',
  'Hostel Warden · Anushakshi Girls Hostel',
  'Electoral Literacy Club Chairperson',
];

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export default function App() {
  useScrollReveal();
  const [activePillarId, setActivePillarId] = useState('scouting');
  const [activeImpactId, setActiveImpactId] = useState('health');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activePillar =
    allRounderPillars.find((p) => p.id === activePillarId) || allRounderPillars[0];
  const activeImpact =
    socialImpactCategories.find((c) => c.id === activeImpactId) || socialImpactCategories[0];

  return (
    <div>
      {/* Sticky Navbar */}
      <header className="site-nav">
        <div className="container nav-inner">
          <a href="#top" className="brand-mark">
            <span className="brand-monogram">DB</span>
            <span>
              <span className="brand-name">{profile.shortName}</span>
              <span className="brand-sub">Educator · BSG · Social Impact</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary Navigation">
            <a href="#all-rounder">All-Rounder</a>
            <a href="#trajectory">Growth Graph</a>
            <a href="#impact">Impact Chart</a>
            <a href="#culture">Theatre</a>
            <a href="#leadership">Leadership</a>
            <a href="#archive" className="nav-cta">
              Archive
            </a>
          </nav>

          <button
            className="mobile-menu-btn"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
          <a href="#all-rounder" onClick={() => setMobileMenuOpen(false)}>All-Rounder Matrix</a>
          <a href="#trajectory" onClick={() => setMobileMenuOpen(false)}>16-Year Trajectory</a>
          <a href="#education" onClick={() => setMobileMenuOpen(false)}>IT + MSW Bridge</a>
          <a href="#impact" onClick={() => setMobileMenuOpen(false)}>Social Impact Chart</a>
          <a href="#culture" onClick={() => setMobileMenuOpen(false)}>Theatre &amp; Welfare</a>
          <a href="#leadership" onClick={() => setMobileMenuOpen(false)}>Leadership</a>
          <a href="#archive" onClick={() => setMobileMenuOpen(false)}>Archive</a>
        </div>
      </header>

      <main id="top">
        {/* Bespoke Editorial Magazine Hero */}
        <section className="hero">
          <div className="container">
            <div className="hero-masthead">
              <span>Silver Oak University · Ahmedabad</span>
              <span>Educator · BSG Guide Captain · MSW &amp; B.Sc. IT</span>
              <span>Portfolio Monograph</span>
            </div>

            <div className="hero-editorial-grid">
              <div className="reveal is-visible">
                <div className="hero-kicker">
                  Youth Leadership · Theatre · Rural Innovation
                </div>
                <h1 className="hero-display">
                  Dhruva
                  <span className="hero-display-italic">Ajaybhai Bhatt</span>
                </h1>

                <div className="hero-sub-split">
                  <p className="hero-lead">
                    Blending <strong>Information Technology</strong>, <strong>Social Work</strong>,{' '}
                    <strong>Bharat Scouts &amp; Guides</strong>, and <strong>Theatre</strong> to
                    empower students and rural communities across Gujarat for over 7 years.
                  </p>

                  {/* Rotating Circular Stamp Seal */}
                  <svg
                    viewBox="0 0 120 120"
                    className="hero-seal"
                    aria-label="Rashtrapati Guide Award 2013 Seal"
                  >
                    <defs>
                      <path
                        id="sealCirclePath"
                        d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                      />
                    </defs>
                    <circle cx="60" cy="60" r="56" fill="#FAF7F2" stroke="#1A4B8C" strokeWidth="1.2" />
                    <circle cx="60" cy="60" r="30" fill="#EBF1F8" stroke="#1A4B8C" strokeWidth="1" />
                    <text
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="8.2"
                      fontWeight="700"
                      fill="#1A4B8C"
                      letterSpacing="1.6"
                      className="anim-spin-slow"
                    >
                      <textPath href="#sealCirclePath">
                        RASHTRAPATI GUIDE • 2013 • BSG INDIA •
                      </textPath>
                    </text>
                    <text
                      x="60"
                      y="58"
                      textAnchor="middle"
                      fontFamily="Fraunces, Georgia, serif"
                      fontSize="13"
                      fontWeight="700"
                      fill="#C86D3B"
                    >
                      7+
                    </text>
                    <text
                      x="60"
                      y="71"
                      textAnchor="middle"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="7"
                      fontWeight="700"
                      fill="#1C242B"
                    >
                      YEARS
                    </text>
                  </svg>
                </div>

                <div className="hero-actions">
                  <a href="#all-rounder" className="btn-editorial">
                    Explore 5-Pillar Matrix <ArrowUpRight size={17} />
                  </a>
                  <a href="#trajectory" className="link-editorial">
                    16-Year Growth Graph →
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-editorial"
                    style={{ color: 'var(--ink-primary)', borderColor: 'var(--border-strong)' }}
                  >
                    <Linkedin size={15} /> LinkedIn
                  </a>
                </div>

                {/* Architectural Index Strip */}
                <div className="hero-index-strip">
                  <div className="hero-index-cell">
                    <span className="hero-index-num">01 / EXPERIENCE</span>
                    <strong>
                      <AnimatedCounter target={7} suffix="+" />
                    </strong>
                    <span className="label">Years Impact</span>
                  </div>
                  <div className="hero-index-cell">
                    <span className="hero-index-num">02 / SCOUTING</span>
                    <strong>
                      <AnimatedCounter target={100} suffix="+" />
                    </strong>
                    <span className="label">Cadets Trained</span>
                  </div>
                  <div className="hero-index-cell">
                    <span className="hero-index-num">03 / MENTEES</span>
                    <strong>
                      <AnimatedCounter target={4} suffix="+" />
                    </strong>
                    <span className="label">Rajya Puraskar</span>
                  </div>
                  <div className="hero-index-cell">
                    <span className="hero-index-num">04 / OUTREACH</span>
                    <strong>
                      <AnimatedCounter target={20} suffix="+" />
                    </strong>
                    <span className="label">Social Drives</span>
                  </div>
                </div>
              </div>

              {/* Architectural Arch Portrait */}
              <div className="arch-portrait-wrap reveal is-visible reveal-delay-1">
                <div className="arch-accent-panel" aria-hidden="true" />
                <div className="arch-portrait-card">
                  <img
                    src={profile.photo}
                    alt="Dhruva Ajaybhai Bhatt in Bharat Scouts and Guides uniform"
                  />
                  <div className="arch-plate">
                    <span className="arch-plate-fig">FIG. 01 · PORTRAIT</span>
                    <span className="arch-plate-role">
                      BSG Cell &amp; Programme Coordinator
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3-Card Visual Philosophy Strip */}
          <div className="container bento-3">
            <div className="card reveal" style={{ padding: '22px', borderTop: '3px solid var(--cobalt)' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--cobalt)', fontWeight: 700 }}>
                PHILOSOPHY
              </span>
              <h3 style={{ fontSize: '1.15rem', margin: '6px 0' }}>Beyond Classrooms</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>{profile.philosophy}</p>
            </div>
            <div className="card reveal reveal-delay-1" style={{ padding: '22px', borderTop: '3px solid var(--terracotta)' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--terracotta-deep)', fontWeight: 700 }}>
                MISSION
              </span>
              <h3 style={{ fontSize: '1.15rem', margin: '6px 0' }}>Experiential Empowerment</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>{profile.mission}</p>
            </div>
            <div className="card reveal reveal-delay-2" style={{ padding: '22px', borderTop: '3px solid var(--sage)' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--sage)', fontWeight: 700 }}>
                VISION
              </span>
              <h3 style={{ fontSize: '1.15rem', margin: '6px 0' }}>Purposeful Citizens</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>{profile.vision}</p>
            </div>
          </div>
        </section>

        {/* Live Scrolling Role Marquee */}
        <div className="marquee-strip" aria-label="Highlights Ticker">
          <div className="marquee-track">
            {[...marqueeRoles, ...marqueeRoles].map((item, idx) => (
              <span key={`${item}-${idx}`} className="marquee-item">
                <span className="marquee-dot" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Interactive All-Rounder Radar + Competency Bars */}
        <section id="all-rounder" className="section section-alt">
          <div className="container">
            <div className="section-header reveal">
              <span className="eyebrow">Visual Competency Matrix</span>
              <h2>5-Pillar All-Rounder Radar</h2>
              <p>Tap any node on the compass or bar to inspect each domain.</p>
            </div>

            <div className="allrounder-layout">
              <div className="card reveal" style={{ padding: '24px' }}>
                <AllRounderRadarSVG activeId={activePillarId} onSelect={setActivePillarId} />
                <div
                  style={{
                    marginTop: '14px',
                    padding: '16px',
                    borderRadius: '12px',
                    background: activePillar.bg,
                    border: '1px solid var(--border-hairline)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '6px',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        color: activePillar.color,
                      }}
                    >
                      {activePillar.metric}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        fontWeight: 600,
                        color: 'var(--ink-muted)',
                      }}
                    >
                      Impact Index: {pillarScores[activePillar.id]}%
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.14rem', marginBottom: '8px' }}>{activePillar.title}</h3>
                  <ul className="bullet-list">
                    {activePillar.highlights.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={15} color={activePillar.color} style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pillar-list reveal reveal-delay-1">
                {allRounderPillars.map((pillar) => {
                  const Icon = pillarIcons[pillar.id] || Compass;
                  const isActive = pillar.id === activePillarId;
                  const score = pillarScores[pillar.id];
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      className={`pillar-btn ${isActive ? 'active' : ''}`}
                      onClick={() => setActivePillarId(pillar.id)}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', width: '100%' }}>
                        <span
                          className="pillar-icon"
                          style={{ background: pillar.bg, color: pillar.color }}
                        >
                          <Icon size={20} />
                        </span>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span
                              style={{
                                fontFamily: 'var(--font-display)',
                                fontWeight: 600,
                                fontSize: '1.02rem',
                                color: 'var(--ink-primary)',
                              }}
                            >
                              {pillar.short}
                            </span>
                            <span
                              style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.72rem',
                                fontWeight: 600,
                                color: pillar.color,
                              }}
                            >
                              {pillar.metric}
                            </span>
                          </div>
                          <div className="progress-track">
                            <div
                              className="progress-fill"
                              style={{ width: `${score}%`, background: pillar.color }}
                            />
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Career Trajectory Area Graph + Scouting Visual */}
        <section id="trajectory" className="section">
          <div className="container">
            <div className="section-header reveal">
              <span className="eyebrow">Milestones &amp; Awards Graph</span>
              <h2>From School Scout to National Recognition</h2>
              <p>Click any milestone dot on the growth curve to explore her 16-year journey.</p>
            </div>

            <div className="reveal" style={{ marginBottom: '28px' }}>
              <ImpactTrajectoryChart />
            </div>

            <div className="feature-split">
              <div className="illustration-panel reveal">
                <ScoutingEmblemIllustration />
                <div className="visual-chip-grid" style={{ marginTop: '16px' }}>
                  <div className="visual-chip">
                    <Award size={16} color="#1A4B8C" /> 100+ Students Trained
                  </div>
                  <div className="visual-chip">
                    <Sparkles size={16} color="#C98A2C" /> 4+ Rajya Puraskars
                  </div>
                  <div className="visual-chip">
                    <BookOpen size={16} color="#2F6B4F" /> 1-Credit Social Course
                  </div>
                  <div className="visual-chip">
                    <Users size={16} color="#C86D3B" /> Women’s Empowerment Camps
                  </div>
                </div>
              </div>

              <div className="grid-2 reveal reveal-delay-1">
                {awards.map((award) => (
                  <div
                    key={award.title}
                    className="card"
                    style={{
                      padding: '18px',
                      borderStyle: award.upcoming ? 'dashed' : 'solid',
                      background: award.upcoming ? 'var(--ochre-soft)' : 'var(--surface)',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        color: award.upcoming ? 'var(--terracotta-deep)' : 'var(--cobalt)',
                      }}
                    >
                      {award.year}
                    </span>
                    <h4 style={{ fontSize: '1.02rem', margin: '4px 0' }}>{award.title}</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>{award.presenter}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* IT + MSW Venn Diagram & Teaching Timeline */}
        <section id="education" className="section section-alt">
          <div className="container">
            <div className="feature-split">
              <div className="illustration-panel reveal">
                <span className="eyebrow eyebrow-sage" style={{ marginBottom: '12px' }}>
                  Interdisciplinary Edge
                </span>
                <h3 style={{ fontSize: '1.45rem', marginBottom: '14px' }}>
                  B.Sc. IT + Master of Social Work
                </h3>
                <EducationBridgeVenn />
              </div>

              <div className="reveal reveal-delay-1" style={{ display: 'grid', gap: '14px' }}>
                {educationAndTeaching.teaching.map((t) => (
                  <div key={t.school} className="card" style={{ padding: '18px 20px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                    <div>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 700, color: 'var(--cobalt)' }}>
                        {t.period}
                      </span>
                      <h4 style={{ fontSize: '1.06rem', margin: '2px 0' }}>{t.school}</h4>
                      <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>{t.role}</div>
                    </div>
                    <span className="eyebrow eyebrow-sage" style={{ fontSize: '0.68rem', flexShrink: 0 }}>
                      Educator
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Social Work Donut Chart + Khet Viman Illustration */}
        <section id="impact" className="section">
          <div className="container">
            <div className="section-header reveal">
              <span className="eyebrow eyebrow-terracotta">Visual Impact Breakdown</span>
              <h2>Social Work &amp; Rural Innovation</h2>
              <p>Click any ring segment or tab to explore all 20 grassroots initiatives.</p>
            </div>

            <div className="tabs-bar" role="tablist" aria-label="Social Work Categories">
              {socialImpactCategories.map((cat) => {
                const Icon = impactIcons[cat.id] || HeartHandshake;
                const isActive = cat.id === activeImpactId;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`tab-pill ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveImpactId(cat.id)}
                  >
                    <Icon size={16} />
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="feature-split">
              <div className="card reveal" style={{ padding: '24px' }}>
                <div className="donut-split">
                  <SocialImpactDonut
                    categories={socialImpactCategories}
                    activeId={activeImpactId}
                    onSelect={setActiveImpactId}
                  />
                  <div>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        color: activeImpact.color,
                      }}
                    >
                      {activeImpact.items.length} INITIATIVES
                    </span>
                    <h3 style={{ fontSize: '1.35rem', margin: '4px 0 12px' }}>{activeImpact.label}</h3>
                    <div style={{ display: 'grid', gap: '8px' }}>
                      {activeImpact.items.map((item) => (
                        <div key={item} className="visual-chip" style={{ padding: '8px 11px', fontSize: '0.82rem' }}>
                          <span className="bullet-dot" style={{ background: activeImpact.color, marginTop: 0 }} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="illustration-panel reveal reveal-delay-1">
                <RuralInnovationIllustration />
                <div className="visual-chip-grid" style={{ marginTop: '14px' }}>
                  <div className="visual-chip">
                    <Sprout size={15} color="#2F6B4F" /> Dodar Mushroom Training
                  </div>
                  <div className="visual-chip">
                    <Compass size={15} color="#1A4B8C" /> Khet Viman Drone Demo
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Theatre & Hostel Welfare Visual Split */}
        <section id="culture" className="section section-alt">
          <div className="container">
            <div className="section-header reveal">
              <span className="eyebrow eyebrow-terracotta">Performing Arts &amp; Student Care</span>
              <h2>Theatre Stage &amp; Campus Mentorship</h2>
            </div>

            <div className="feature-split">
              <div className="illustration-panel reveal">
                <TheatreStageIllustration />
                <div className="visual-chip-grid" style={{ marginTop: '14px' }}>
                  {culturalHighlights.map((item) => (
                    <div key={item} className="visual-chip" style={{ fontSize: '0.8rem' }}>
                      <Mic size={14} color="#C86D3B" style={{ flexShrink: 0 }} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="reveal reveal-delay-1" style={{ display: 'grid', gap: '18px' }}>
                <div className="card" style={{ padding: '24px', borderLeft: '4px solid var(--cobalt)' }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      color: 'var(--cobalt)',
                    }}
                  >
                    <Calendar size={14} /> Jan 2026 – Present
                  </span>
                  <h3 style={{ fontSize: '1.25rem', margin: '6px 0' }}>
                    Hostel Warden · Anushakshi Girls Hostel
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                    Residential welfare, safety, discipline &amp; parent-management coordination.
                  </p>
                </div>

                <div className="card" style={{ padding: '22px' }}>
                  <h3 style={{ fontSize: '1.15rem', marginBottom: '12px' }}>Student Mentorship Pillars</h3>
                  <div className="visual-chip-grid">
                    {studentWelfareHighlights.map((item) => (
                      <div key={item} className="visual-chip" style={{ fontSize: '0.8rem' }}>
                        <CheckCircle2 size={14} color="#2F6B4F" style={{ flexShrink: 0 }} />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Institutional Governance & Convocation Progression Stepper */}
        <section id="leadership" className="section">
          <div className="container">
            <div className="section-header reveal">
              <span className="eyebrow">Institutional Stewardship</span>
              <h2>Leadership &amp; Convocation Progression</h2>
            </div>

            {/* Convocation Visual Stepper */}
            <div className="card reveal" style={{ padding: '24px', background: 'var(--bg-linen)', marginBottom: '24px' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', fontWeight: 700, color: 'var(--terracotta-deep)', marginBottom: '12px' }}>
                CONVOCATION LEADERSHIP PROGRESSION
              </div>
              <div className="grid-3">
                {convocationRoles.map((c, idx) => (
                  <div
                    key={c.year}
                    style={{
                      background: 'var(--surface)',
                      border: '1px solid var(--border-hairline)',
                      borderRadius: '12px',
                      padding: '16px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                    }}
                  >
                    <span
                      style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '999px',
                        background: 'var(--cobalt)',
                        color: '#fff',
                        display: 'grid',
                        placeItems: 'center',
                        fontFamily: 'var(--font-mono)',
                        fontWeight: 700,
                        fontSize: '0.85rem',
                        flexShrink: 0,
                      }}
                    >
                      0{idx + 1}
                    </span>
                    <div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--terracotta-deep)', fontWeight: 600 }}>
                        {c.year}
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>{c.title}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid-3 reveal reveal-delay-1">
              {leadershipRoles.map((item) => (
                <div key={item.role} className="card" style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <Building2 size={18} color="#1A4B8C" />
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 600, color: 'var(--cobalt)' }}>
                      {item.period}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.04rem', marginBottom: '4px' }}>{item.role}</h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>{item.org}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Future Goals & Visual Archive */}
        <section id="archive" className="section section-alt">
          <div className="container">
            <div className="grid-2 reveal" style={{ marginBottom: '40px', alignItems: 'stretch' }}>
              <div className="card" style={{ padding: '26px' }}>
                <span className="eyebrow eyebrow-sage" style={{ marginBottom: '12px' }}>Looking Ahead</span>
                <h3 style={{ fontSize: '1.45rem', marginBottom: '14px' }}>Future Goals</h3>
                <div className="visual-chip-grid">
                  {futureGoals.map((goal) => (
                    <div key={goal} className="visual-chip" style={{ fontSize: '0.8rem' }}>
                      <Sparkles size={14} color="#2F6B4F" style={{ flexShrink: 0 }} />
                      <span>{goal}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="card"
                style={{
                  padding: '32px',
                  background: 'var(--cobalt)',
                  color: '#FFFFFF',
                  borderColor: 'var(--cobalt)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                }}
              >
                <Award size={28} style={{ marginBottom: '14px', color: '#FBF4E6' }} />
                <h3 style={{ color: '#FFFFFF', fontSize: '1.5rem', marginBottom: '12px' }}>
                  Learning, Leadership &amp; Service
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.92)', fontSize: '1rem', lineHeight: 1.7 }}>
                  “{profile.closingQuote}”
                </p>
              </div>
            </div>

            <div className="grid-3 reveal reveal-delay-1">
              {archiveSections.map((sec) => (
                <div key={sec.title} className="card" style={{ padding: '22px' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--ink-muted)', marginBottom: '6px' }}>
                    ARCHIVE READY
                  </div>
                  <h3 style={{ fontSize: '1.16rem', marginBottom: '10px' }}>{sec.title}</h3>
                  <ul className="bullet-list">
                    {sec.items.map((item) => (
                      <li key={item}>
                        <span className="bullet-dot" style={{ background: 'var(--cobalt)' }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer style={{ padding: '32px 0', borderTop: '1px solid var(--border-hairline)', background: 'var(--bg-ivory)' }}>
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '14px' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.02rem' }}>{profile.name}</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
              Silver Oak University, Ahmedabad · Bharat Scouts &amp; Guides · MSW &amp; B.Sc. IT
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap' }}>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="link-editorial"
              style={{ fontSize: '0.84rem' }}
            >
              <Linkedin size={14} /> LinkedIn Profile
            </a>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
              Personal &amp; Professional Portfolio
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
