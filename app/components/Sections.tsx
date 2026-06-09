'use client';
import { Users, Waves, HeartHandshake, Accessibility, ArrowRight, ClipboardCheck, Compass, Presentation, Stethoscope, Building2, Mic2, Image as ImageIcon } from 'lucide-react';
import Image from 'next/image';

/* ---- Approach ----------------------------------------- */
export function ApproachSection() {
  const items = [
    { Icon: Users,         title: 'Designed with, not for',    desc: 'Built alongside neurodivergent people and clinicians — lived experience shapes every decision, from copy to colour.' },
    { Icon: Waves,         title: 'Calm by default',           desc: 'Reduced motion, low-glare dark mode, and generous white space. Nothing flashes, nothing rushes you.' },
    { Icon: HeartHandshake,title: 'No judgment, ever',         desc: 'No streaks to lose, no red error states. Progress is noticed kindly — and rest counts too.' },
    { Icon: Accessibility, title: 'Accessible at every level', desc: 'WCAG AA contrast, visible focus, clear plain language, and large, forgiving touch targets.' },
  ];
  return (
    <section id="approach" style={{ background: 'var(--surface-card)', borderTop: '1px solid var(--border-soft)', borderBottom: '1px solid var(--border-soft)', padding: '88px 0' }}>
      <div className="sn-container">
        <div style={{ maxWidth: 580, marginBottom: 52 }} className="sn-reveal in">
          <span className="sn-eyebrow">Our approach</span>
          <h2 style={{ fontSize: 40, letterSpacing: '-.02em', margin: '14px 0 16px' }}>Sael means &ldquo;wise&rdquo;</h2>
          <p style={{ fontSize: 18, lineHeight: 1.65, margin: 0, color: 'var(--text-body)' }}>
            Clear-eyed, grounded support. We hold that standard in how we build, not just in what we say — and we turn our accessibility promises into concrete, checkable commitments.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }} className="sn-2col-grid">
          {items.map(({ Icon, title, desc }) => (
            <div key={title} className="sn-card sn-reveal in" style={{ display: 'flex', gap: 18, padding: 26, boxShadow: 'none', border: '1px solid var(--border-soft)' }}>
              <span style={{ width: 48, height: 48, borderRadius: 14, flexShrink: 0, background: 'var(--sage-100)', color: 'var(--sage-700)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={24} />
              </span>
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 19, color: 'var(--text-strong)', margin: '2px 0 6px' }}>{title}</h3>
                <p style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--text-body)', margin: 0 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:680px){.sn-2col-grid{grid-template-columns:1fr!important;}}`}</style>
    </section>
  );
}

/* ---- About -------------------------------------------- */
export function AboutSection() {
  return (
    <section id="about" style={{ padding: '88px 0', background: 'var(--surface-canvas)' }}>
      <div className="sn-container">
        <div style={{ display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: 64, alignItems: 'start' }} className="sn-about-grid">

          {/* Portrait — LEFT */}
          <div className="sn-reveal in" style={{ position: 'relative' }}>
            <div style={{
              borderRadius: 'var(--radius-xl)',
              background: 'linear-gradient(160deg, var(--sage-100) 0%, var(--clay-100) 100%)',
              aspectRatio: '3/4', maxHeight: 520, width: '100%',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              border: '1px solid var(--border-soft)', color: 'var(--text-muted)', gap: 12,
            }}>
              <ImageIcon size={36} strokeWidth={1.5} style={{ opacity: 0.4 }} />
              <p style={{ fontSize: 14, textAlign: 'center', maxWidth: 180, margin: 0, lineHeight: 1.5 }}>
                A warm, natural-light portrait of Hannah goes here
              </p>
            </div>
            {/* Star stamp */}
            <div style={{
              position: 'absolute', bottom: -18, right: -18,
              width: 60, height: 60, borderRadius: '50%',
              background: 'var(--slate-700)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: 'var(--shadow-md)',
            }}>
              <Image src="/saelnorth-star.png" alt="" width={32} height={32} style={{ filter: 'brightness(0) invert(.9)', opacity: .8 }} />
            </div>
          </div>

          {/* Text — RIGHT */}
          <div className="sn-reveal in">
            <span className="sn-eyebrow">Why we exist</span>
            <h2 style={{ fontSize: 40, letterSpacing: '-.02em', margin: '14px 0 22px', lineHeight: 1.1 }}>
              Tools that fit the mind,<br />not the other way around
            </h2>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: 'var(--text-body)' }}>
              Sael North began with a simple, frustrating observation: most wellbeing apps are built for a mind that runs on streaks, reminders, and tidy productivity. For a lot of neurodivergent people, those same features quietly become another way to feel behind.
            </p>
            <blockquote style={{
              margin: '24px 0', padding: '4px 0 4px 20px',
              borderLeft: '3px solid var(--clay-400)',
              fontStyle: 'normal', color: 'var(--text-body)',
              fontSize: 17, lineHeight: 1.7,
            }}>
              &ldquo;I wanted something that met me on a heavy day — not something that punished me for having one.&rdquo;
            </blockquote>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: 'var(--text-body)', marginBottom: 32 }}>
              So we build differently. We design with neurodivergent people and clinicians from the first sketch, treat accessibility as a baseline rather than a feature, and write every word to be plain, warm, and free of judgment. The result is a small family of apps that feel interconnected and grounded — never clinical, never fragmented.
            </p>
            <div style={{ fontSize: 14, color: 'var(--text-muted)', fontStyle: 'italic' }}>Hannah Feehan, founder of Sael North</div>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:760px){.sn-about-grid{grid-template-columns:1fr!important;gap:40px!important;}}`}</style>
    </section>
  );
}

/* ---- Services ----------------------------------------- */
export function ServicesSection() {
  const svcs = [
    { Icon: ClipboardCheck, title: 'Accessibility & ND audits',     tint: 'var(--clay-100)',  ic: 'var(--clay-600)',  desc: 'A clear, practical review of your product or service against neurodiversity-affirming and WCAG standards — with prioritised, plain-language recommendations.' },
    { Icon: Compass,        title: 'Product & design consulting',   tint: 'var(--clay-100)',  ic: 'var(--clay-600)',  desc: 'Hands-on help shaping calm, inclusive digital experiences — from research with lived-experience participants through to interface and copy.' },
    { Icon: Presentation,   title: 'Training & workshops',          tint: 'var(--clay-100)',  ic: 'var(--clay-600)',  desc: 'Sessions for teams and clinicians on neurodiversity-affirming language, design, and everyday practice — grounded in real experience.' },
    { Icon: Stethoscope,    title: 'Clinical & NHS partnerships',   tint: 'var(--sage-100)',  ic: 'var(--sage-700)',  desc: 'Collaboration to make sure our tools sit safely alongside real care pathways — not in place of clinical support, but complementing it.' },
    { Icon: Building2,      title: 'Workplace wellbeing',           tint: 'var(--sage-100)',  ic: 'var(--sage-700)',  desc: 'Helping employers support neurodivergent colleagues with practical tools, adjustments, and a calmer everyday culture.' },
    { Icon: Mic2,           title: 'Speaking & advocacy',           tint: 'var(--sage-100)',  ic: 'var(--sage-700)',  desc: 'Talks and panels on building technology that includes neurodivergent minds from the very beginning — for conferences, teams, and boards.' },
  ];
  return (
    <section id="services" style={{ padding: '88px 0', background: 'var(--surface-canvas)' }}>
      <div className="sn-container">
        <div style={{ maxWidth: 580, marginBottom: 52 }} className="sn-reveal in">
          <span className="sn-eyebrow">For clinicians &amp; partners</span>
          <h2 style={{ fontSize: 40, letterSpacing: '-.02em', margin: '14px 0 16px' }}>
            Working together on<br />neurodiversity-affirming care
          </h2>
          <p style={{ fontSize: 18, lineHeight: 1.65, margin: 0, color: 'var(--text-body)' }}>
            Beyond our own apps, we partner with clinics, services, and organisations who want to build for neurodivergent people the right way.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20, marginBottom: 32 }} className="sn-svc-grid">
          {svcs.map(({ Icon, title, desc, tint, ic }) => (
            <div key={title} className="sn-card sn-reveal in" style={{ padding: 28 }}>
              <span style={{ width: 52, height: 52, borderRadius: 14, background: tint, color: ic, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                <Icon size={24} />
              </span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 18, color: 'var(--text-strong)', margin: '0 0 10px' }}>{title}</h3>
              <p style={{ fontSize: 14.5, lineHeight: 1.6, color: 'var(--text-body)', margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>

        {/* Partnership CTA */}
        <div className="sn-reveal in" style={{
          background: 'var(--sage-700)', borderRadius: 'var(--radius-xl)',
          padding: '36px 40px', color: 'var(--text-on-dark)',
        }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 26, color: '#fff', margin: '0 0 8px' }}>
            Exploring a partnership?
          </h3>
          <p style={{ fontSize: 16, lineHeight: 1.6, margin: '0 0 24px', opacity: 0.85, maxWidth: 520 }}>
            Tell us a little about your service or organisation — we'll take it from there, at your pace.
          </p>
          <a href="#contact" className="sn-btn sn-btn--accent sn-btn--lg">
            Start a conversation <ArrowRight size={18} />
          </a>
        </div>
      </div>
      <style>{`
        @media(max-width:900px){.sn-svc-grid{grid-template-columns:1fr 1fr!important;}}
        @media(max-width:560px){.sn-svc-grid{grid-template-columns:1fr!important;}}
      `}</style>
    </section>
  );
}

/* ---- Impact / Goals ----------------------------------- */
export function ImpactSection() {
  return (
    <section id="impact" style={{ background: 'var(--surface-card)', borderTop: '1px solid var(--border-soft)', padding: '88px 0' }}>
      <div className="sn-container">
        <div style={{ maxWidth: 580, marginBottom: 52 }} className="sn-reveal in">
          <span className="sn-eyebrow">Our goals</span>
          <h2 style={{ fontSize: 40, letterSpacing: '-.02em', margin: '14px 0 16px' }}>What we hold ourselves to</h2>
          <p style={{ fontSize: 18, lineHeight: 1.65, margin: 0, color: 'var(--text-body)' }}>
            We'd rather commit to standards we can keep than to numbers we can't. These are the promises baked into everything we ship.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20 }} className="sn-impact-grid">
          {[
            { num: 'AA',   lab: 'Minimum WCAG contrast on every screen we ship — no exceptions.' },
            { num: '0',    lab: 'Streaks, guilt mechanics, or red error states. Rest is productive too.' },
            { num: '100%', lab: 'Of features tested with neurodivergent people before they reach you.' },
            { num: '∞',    lab: 'Reduced-motion and low-glare modes — calm is a setting you never lose.' },
          ].map(({ num, lab }) => (
            <div key={num} className="sn-card sn-reveal in" style={{ padding: 26, background: 'var(--surface-canvas)' }}>
              <div className="sn-impact-num" style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-4xl)', color: 'var(--sage-600)', letterSpacing: '-.02em', lineHeight: 1, marginBottom: 12 }}>{num}</div>
              <div style={{ fontSize: 'var(--text-sm)', lineHeight: 1.55, color: 'var(--text-body)' }}>{lab}</div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media(max-width:860px){.sn-impact-grid{grid-template-columns:1fr 1fr!important;}}
        @media(max-width:480px){.sn-impact-grid{grid-template-columns:1fr!important;}}
      `}</style>
    </section>
  );
}
