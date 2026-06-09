'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Moon, Sun, Menu, X, ArrowRight } from 'lucide-react';

const NAV = [['Our apps','#apps'],['Our approach','#approach'],['About','#about'],['For partners','#services'],['Contact','#contact']] as const;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    window.addEventListener('scroll', () => setScrolled(window.scrollY > 6), { passive: true });
    const forceDark = new URLSearchParams(window.location.search).get('dark') !== null;
    try {
      const saved = localStorage.getItem('sn-theme');
      if (forceDark || saved === 'dark' || saved === null) toggle(true);
    } catch { toggle(true); }
  }, []);

  function toggle(force?: boolean) {
    const next = force !== undefined ? force : !dark;
    setDark(next);
    document.documentElement.setAttribute('data-theme', next ? 'dark' : '');
    if (!next) document.documentElement.removeAttribute('data-theme');
    try { localStorage.setItem('sn-theme', next ? 'dark' : 'light'); } catch {}
  }

  return (
    <>
      <header style={{
        position:'fixed',top:0,width:'100%',zIndex:100,
        background:'color-mix(in srgb, var(--surface-canvas) 88%, transparent)',
        backdropFilter:'blur(10px)',WebkitBackdropFilter:'blur(10px)',
        borderBottom: scrolled ? '1px solid var(--border-soft)' : '1px solid transparent',
        transition:'border-color var(--duration-base) var(--ease-standard)',
      }}>
        <div className="sn-container" style={{height:74,display:'flex',alignItems:'center',justifyContent:'space-between',gap:24}}>

          <a href="#top" style={{display:'flex',alignItems:'center',flexShrink:0}}>
            <Image src="/saelnorth-logo-horizontal.png" alt="Sael North" width={140} height={32}
              className="sn-brand-logo" style={{height:30,width:'auto'}} priority />
          </a>

          <nav style={{display:'flex',gap:28,alignItems:'center'}} className="sn-header-nav">
            {NAV.map(([label,href]) => (
              <a key={href} href={href} style={{fontSize:15,fontWeight:500,color:'var(--text-body)',whiteSpace:'nowrap',textDecoration:'none'}}>
                {label}
              </a>
            ))}
          </nav>

          <div style={{display:'flex',alignItems:'center',gap:10,flexShrink:0}}>
            <button onClick={() => toggle()} className="sn-iconbtn sn-iconbtn--md" aria-label="Toggle theme">
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a href="#apps" className="sn-btn sn-btn--primary sn-btn--sm sn-header-cta">
              Get the apps <ArrowRight size={15} />
            </a>
            <button onClick={() => setOpen(true)} className="sn-header-ham" aria-label="Open menu"
              style={{display:'none',width:42,height:42,background:'transparent',border:'none',cursor:'pointer',color:'var(--text-body)',alignItems:'center',justifyContent:'center',borderRadius:'var(--radius-pill)'}}>
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Scrim */}
      <div onClick={() => setOpen(false)} style={{position:'fixed',inset:0,zIndex:150,background:'var(--surface-scrim)',opacity:open?1:0,pointerEvents:open?'auto':'none',transition:'opacity var(--duration-base)'}} />

      {/* Drawer */}
      <div style={{position:'fixed',top:0,right:0,bottom:0,zIndex:200,width:'min(84vw,340px)',background:'var(--surface-canvas)',boxShadow:'var(--shadow-xl)',padding:24,display:'flex',flexDirection:'column',gap:2,transform:open?'translateX(0)':'translateX(100%)',transition:'transform var(--duration-slow) var(--ease-out)'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20}}>
          <Image src="/saelnorth-logo-horizontal.png" alt="Sael North" width={120} height={28} style={{height:28,width:'auto'}} />
          <button onClick={() => setOpen(false)} style={{background:'transparent',border:'none',cursor:'pointer',color:'var(--text-strong)',width:40,height:40,display:'flex',alignItems:'center',justifyContent:'center',borderRadius:'var(--radius-pill)'}}>
            <X size={22} />
          </button>
        </div>
        {NAV.map(([label,href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}
            style={{display:'block',padding:'13px 8px',fontFamily:'var(--font-display)',fontWeight:600,fontSize:'var(--text-lg)',color:'var(--text-strong)',borderBottom:'1px solid var(--border-soft)',textDecoration:'none'}}>
            {label}
          </a>
        ))}
        <a href="#apps" onClick={() => setOpen(false)} className="sn-btn sn-btn--primary sn-btn--md sn-btn--block" style={{marginTop:20,justifyContent:'center'}}>
          Get the apps <ArrowRight size={18} />
        </a>
      </div>

      <style>{`
        @media(max-width:860px){
          .sn-header-nav,.sn-header-cta{display:none!important;}
          .sn-header-ham{display:flex!important;}
        }
      `}</style>
    </>
  );
}
