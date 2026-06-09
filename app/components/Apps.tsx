'use client';
import { useState } from 'react';
import { Feather, ListChecks, CloudSun, PenLine, Sparkles, Sun, CheckCircle2, Cloud, ArrowRight } from 'lucide-react';

export default function Apps() {
  const [tab, setTab] = useState<'wm'|'mi'>('wm');
  const [weather, setWeather] = useState('calm');
  const [checks, setChecks] = useState([false, false, true, false]);
  const tasks = ['Morning routine', 'Take your meds', 'Move for 10 mins', 'One thing for you'];

  const wmFeatures = [
    [CloudSun, 'Weather check-ins',      'Clear, calm, cloudy, rainy, heavy — just notice, no judgment.'],
    [PenLine,  'Gentle prompts',          'One small, open question a day. Write a line or a page.'],
    [Sparkles, 'Patterns, noticed kindly','What lifted you this week — observed, never scored.'],
  ] as const;
  const miFeatures = [
    [Sun,          'Tiny, doable steps',       'Small enough to actually finish. Big enough to make a real difference.'],
    [CheckCircle2, 'Progress, not perfection', 'See what you did today — no judgment, no streaks.'],
    [Cloud,        'Rest is productive too',   'Done for today? That counts. Take it at your pace.'],
  ] as const;

  return (
    <section id="apps" style={{ padding: '88px 0', background: 'var(--surface-canvas)' }}>
      <div className="sn-container">

        {/* Head */}
        <div style={{ textAlign: 'center', marginBottom: 48 }} className="sn-reveal in">
          <span className="sn-eyebrow">Two apps, one family</span>
          <h2 style={{ fontSize: 40, letterSpacing: '-.02em', margin: '12px 0 16px' }}>Made to work together</h2>
          <p style={{ fontSize: 18, lineHeight: 1.65, color: 'var(--text-body)', maxWidth: 520, margin: '0 auto' }}>
            Each app leans on a different slice of the same calm foundation — shared colour, type, and gentleness, tuned to a different part of your day.
          </p>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 56 }} className="sn-reveal in">
          <div className="sn-tabs__list">
            {[{id:'wm',label:'Wise Mind',Icon:Feather},{id:'mi',label:'Mirian',Icon:ListChecks}].map(({id,label,Icon}) => (
              <button key={id} role="tab" aria-selected={tab===id}
                onClick={() => setTab(id as 'wm'|'mi')} className="sn-tabs__tab">
                <Icon size={15}/> {label}
              </button>
            ))}
          </div>
        </div>

        {/* ---- Wise Mind ---- */}
        {tab === 'wm' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }} className="sn-reveal in sn-app-panel">
            <div>
              <span className="sn-tag">Reflect</span>
              <h3 style={{ fontSize: 36, margin: '16px 0 8px' }}>Wise Mind</h3>
              <p style={{ fontSize: 'var(--text-md)', color: 'var(--sage-600)', fontWeight: 500, margin: '0 0 14px' }}>A reflective journaling &amp; mood companion</p>
              <p style={{ color: 'var(--text-body)', lineHeight: 1.65 }}>Notice how today felt — in your own words, with no streaks to break and no good or bad answers. Mood is framed as weather, so there's nothing to score.</p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '24px 0', display: 'flex', flexDirection: 'column', gap: 18 }}>
                {wmFeatures.map(([Icon,title,desc]) => (
                  <li key={title} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                    <span style={{ width: 42, height: 42, borderRadius: 12, background: 'var(--sage-100)', color: 'var(--sage-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={20}/>
                    </span>
                    <div>
                      <div style={{ fontWeight: 600, color: 'var(--text-strong)', marginBottom: 2 }}>{title}</div>
                      <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-body)', lineHeight: 1.5 }}>{desc}</div>
                    </div>
                  </li>
                ))}
              </ul>
              <a href="#contact" className="sn-btn sn-btn--ghost" style={{ color: 'var(--sage-600)', paddingLeft: 0 }}>
                Learn more about Wise Mind <ArrowRight size={16}/>
              </a>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center' }} className="sn-app-phone">
              <Phone>
                {/* Status bar */}
                <div style={{ padding: '14px 20px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, fontWeight: 600 }}>
                  <span>9:41</span>
                  <div style={{ display: 'flex', gap: 4, alignItems: 'center', opacity: .7 }}>
                    <span style={{ width: 3, height: 3, borderRadius: '50%', background: 'currentColor' }}/><span style={{ width: 3, height: 3, borderRadius: '50%', background: 'currentColor' }}/><span style={{ width: 3, height: 3, borderRadius: '50%', background: 'currentColor' }}/>
                  </div>
                </div>
                {/* App header */}
                <div style={{ padding: '16px 20px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--sage-600)' }}>WISE MIND</span>
                  <div style={{ width: 22, height: 22, opacity: .5 }}>
                    <img src="/saelnorth-star.png" alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }}/>
                  </div>
                </div>
                <div style={{ padding: '0 20px 4px', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, color: 'var(--text-strong)', lineHeight: 1.2 }}>
                  Good morning,<br/>Rowan
                </div>
                <div style={{ padding: '4px 20px 16px', fontSize: 12, color: 'var(--text-muted)' }}>
                  Thursday, 12 June · You don't have to have it all figured out today.
                </div>
                {/* Weather card */}
                <div style={{ margin: '0 14px 12px', background: 'var(--slate-700)', borderRadius: 14, padding: '16px 14px' }}>
                  <div style={{ fontWeight: 600, fontSize: 15, color: '#fff', marginBottom: 4 }}>How's your weather today?</div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,.6)', marginBottom: 14 }}>No right answer — just notice.</div>
                  <div style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
                    {[{l:'Clear',e:'☀️',v:'clear'},{l:'Calm',e:'⛅',v:'calm'},{l:'Cloudy',e:'☁️',v:'cloudy'},{l:'Rainy',e:'🌧️',v:'rainy'},{l:'Heavy',e:'⛈️',v:'heavy'}].map(w => (
                      <button key={w.v} onClick={() => setWeather(w.v)} style={{ flexShrink: 0, width: 56, padding: '8px 4px', borderRadius: 10, border: 'none', background: weather===w.v ? 'var(--sage-600)' : 'rgba(255,255,255,.1)', cursor: 'pointer', fontSize: 11, color: '#fff', fontWeight: weather===w.v ? 700 : 400, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                        <span style={{ fontSize: 18 }}>{w.e}</span>{w.l}
                      </button>
                    ))}
                  </div>
                </div>
                {/* Prompt card */}
                <div style={{ margin: '0 14px 14px', background: 'var(--sage-600)', borderRadius: 14, padding: '16px 14px' }}>
                  <span style={{ display: 'inline-block', fontSize: 10, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', background: 'rgba(255,255,255,.2)', color: '#fff', padding: '3px 8px', borderRadius: 20, marginBottom: 10 }}>Today's prompt</span>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 16, color: '#fff', lineHeight: 1.3 }}>What's one small thing that felt manageable today?</div>
                  <div style={{ marginTop: 10, fontSize: 12, color: 'rgba(255,255,255,.6)' }}>Start when you're ready…</div>
                </div>
              </Phone>
            </div>
          </div>
        )}

        {/* ---- Mirian ---- */}
        {tab === 'mi' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }} className="sn-reveal in sn-app-panel">
            <div>
              <span className="sn-tag" style={{ background: 'var(--clay-100)', color: 'var(--clay-700)' }}>Focus</span>
              <h3 style={{ fontSize: 36, margin: '16px 0 8px' }}>Mirian</h3>
              <p style={{ fontSize: 'var(--text-md)', color: 'var(--clay-600)', fontWeight: 500, margin: '0 0 14px' }}>A gentle daily structure &amp; focus companion</p>
              <p style={{ color: 'var(--text-body)', lineHeight: 1.65 }}>Gentle structure for your day, one manageable step at a time. Never gamified, never guilt-based — rest is treated as productive, not as failure.</p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '24px 0', display: 'flex', flexDirection: 'column', gap: 18 }}>
                {miFeatures.map(([Icon,title,desc]) => (
                  <li key={title} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                    <span style={{ width: 42, height: 42, borderRadius: 12, background: 'var(--clay-100)', color: 'var(--clay-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={20}/>
                    </span>
                    <div>
                      <div style={{ fontWeight: 600, color: 'var(--text-strong)', marginBottom: 2 }}>{title}</div>
                      <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-body)', lineHeight: 1.5 }}>{desc}</div>
                    </div>
                  </li>
                ))}
              </ul>
              <a href="#contact" className="sn-btn sn-btn--ghost" style={{ color: 'var(--clay-600)', paddingLeft: 0 }}>
                Learn more about Mirian <ArrowRight size={16}/>
              </a>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center' }} className="sn-app-phone">
              <Phone>
                <div style={{ padding: '14px 20px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, fontWeight: 600 }}>
                  <span>9:41</span>
                </div>
                <div style={{ padding: '16px 20px 8px' }}>
                  <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--clay-600)' }}>MIRIAN</span>
                </div>
                <div style={{ padding: '0 20px 4px', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, color: 'var(--text-strong)' }}>Today, gently</div>
                <div style={{ padding: '4px 20px 12px', fontSize: 12, color: 'var(--text-muted)' }}>No rush. Take your time.</div>
                {/* Progress */}
                <div style={{ padding: '0 20px 14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>
                    <span>{checks.filter(Boolean).length} of {checks.length}</span>
                    <span>no rush</span>
                  </div>
                  <div className="sn-progress__track">
                    <div className="sn-progress__fill" style={{ width: `${checks.filter(Boolean).length/checks.length*100}%` }}/>
                  </div>
                </div>
                {/* Tasks */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7, padding: '0 14px 14px' }}>
                  {tasks.map((t,i) => (
                    <div key={i} onClick={() => { const n=[...checks]; n[i]=!n[i]; setChecks(n); }}
                      style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 12px', borderRadius: 12, border: '1.5px solid var(--border-default)', background: checks[i] ? 'var(--sage-50)' : 'var(--surface-card-alt)', cursor: 'pointer', userSelect: 'none' }}>
                      <span style={{ width: 20, height: 20, borderRadius: 6, border: `2px solid ${checks[i]?'var(--sage-600)':'var(--border-strong)'}`, background: checks[i] ? 'var(--sage-600)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 11, color: '#fff', fontWeight: 700 }}>
                        {checks[i] ? '✓' : ''}
                      </span>
                      <span style={{ fontSize: 13, fontWeight: 500, color: checks[i] ? 'var(--text-muted)' : 'var(--text-strong)', textDecoration: checks[i] ? 'line-through' : 'none' }}>{t}</span>
                    </div>
                  ))}
                </div>
              </Phone>
            </div>
          </div>
        )}

      </div>
      <style>{`
        @media(max-width:760px){
          .sn-app-panel{grid-template-columns:1fr!important;gap:40px!important;}
          .sn-app-phone{order:-1;}
        }
      `}</style>
    </section>
  );
}

function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      width: 260, background: '#1c1c1e', borderRadius: 48, padding: 10,
      boxShadow: '0 24px 60px rgba(0,0,0,.35), 0 0 0 1px rgba(255,255,255,.06)',
    }}>
      <div className="sn-phone-screen" style={{ background: 'var(--sand-50)', borderRadius: 40, overflow: 'hidden', position: 'relative', minHeight: 460 }}>
        <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 126, height: 34, background: '#1c1c1e', borderRadius: '0 0 24px 24px', zIndex: 10 }}/>
        <div style={{ paddingTop: 36 }}>{children}</div>
      </div>
    </div>
  );
}
