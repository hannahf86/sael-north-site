'use client';
import { useEffect } from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  useEffect(() => {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    document.querySelectorAll('.sn-reveal').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="sn-grain sn-hero" style={{
      paddingTop: 74,
      background: 'radial-gradient(80% 90% at 8% -10%, var(--sage-200) 0%, transparent 50%), radial-gradient(70% 80% at 100% 10%, var(--clay-100) 0%, transparent 55%), var(--sand-100)',
    }}>
      <div className="sn-container" style={{paddingLeft:40,paddingRight:40}}>
        <div className="sn-hero-grid" style={{display:'grid',gridTemplateColumns:'1.15fr 0.85fr',gap:56,alignItems:'center',padding:'84px 0 96px'}}>

          {/* Text */}
          <div className="sn-reveal in">
            <span className="sn-badge sn-badge--sage">
              <span className="sn-badge__dot" />
              Mental health, built for neurodivergent minds
            </span>

            <h1 style={{fontFamily:'var(--font-display)',fontWeight:600,fontSize:56,lineHeight:1.04,letterSpacing:'-.025em',color:'var(--text-strong)',margin:'20px 0 0'}}>
              Wellbeing that's woven together, not scattered.
            </h1>

            <p style={{fontSize:19,lineHeight:1.6,color:'var(--text-body)',margin:'22px 0 32px',maxWidth:500}}>
              Sael North builds calm, accessible apps for neurodivergent people — so the tools meant to help you actually fit the way your mind works.
            </p>

            <div style={{display:'flex',gap:14,flexWrap:'wrap'}}>
              <a href="#apps" className="sn-btn sn-btn--primary sn-btn--lg">Explore our apps</a>
              <a href="#approach" className="sn-btn sn-btn--outline sn-btn--lg">Read our approach</a>
            </div>

            <div style={{display:'flex',gap:28,marginTop:40,flexWrap:'wrap'}}>
              {[['Reduced-motion','by default'],['WCAG AA','contrast, everywhere'],['Built with','lived experience']].map(([k,v]) => (
                <div key={k}>
                  <div className="sn-stat-key" style={{fontFamily:'var(--font-display)',fontWeight:600,fontSize:16,color:'var(--sage-700)'}}>{k}</div>
                  <div style={{fontSize:13.5,color:'var(--text-muted)',marginTop:2}}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Star orbit */}
          <div className="sn-hero-orbit sn-reveal in" style={{display:'flex',justifyContent:'center',alignItems:'center'}}>
            <div className="sn-orbit-circle" style={{
              position:'relative',width:320,height:320,borderRadius:'50%',
              display:'flex',alignItems:'center',justifyContent:'center',
              background:'radial-gradient(circle at 35% 30%, var(--sand-50), var(--sage-100))',
              boxShadow:'var(--shadow-xl)',
            }}>
              <Image src="/saelnorth-star.png" alt="" width={190} height={190}
                style={{animation:'sn-breathe var(--duration-ambient) ease-in-out infinite'}} />
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @keyframes sn-breathe {
          0%,100%{transform:scale(1);}
          50%{transform:scale(1.06);}
        }
        @media(max-width:860px){
          .sn-hero-grid{grid-template-columns:1fr!important;padding:56px 0 72px!important;gap:40px!important;}
          .sn-hero-orbit{order:-1;}
          .sn-hero-orbit>div{width:220px!important;height:220px!important;}
          h1{font-size:2.5rem!important;}
        }
      `}</style>
    </section>
  );
}
