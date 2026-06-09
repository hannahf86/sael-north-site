import Image from 'next/image';

export default function Footer() {
  const cols: [string, string[]][] = [
    ['Apps', ['Wise Mind', 'Mirian', 'What\'s coming']],
    ['Company', ['About us', 'Our approach', 'For partners']],
    ['Support', ['Contact', 'Accessibility', 'Privacy']],
  ];
  const hrefs: Record<string,string> = {'Wise Mind':'#apps','Mirian':'#apps',"What's coming":'#impact','About us':'#about','Our approach':'#approach','For partners':'#services','Contact':'#contact','Accessibility':'#approach','Privacy':'#'};

  return (
    <footer style={{background:'var(--slate-800)',color:'var(--sand-200)'}}>
      <div className="sn-container">
        <div style={{display:'grid',gridTemplateColumns:'1.5fr 1fr 1fr 1fr',gap:40,padding:'64px 0 40px'}} className="sn-footer-grid">
          <div>
            <Image src="/saelnorth-logo-horizontal.png" alt="Sael North" width={130} height={28}
              style={{height:28,width:'auto',filter:'brightness(0) invert(.92)'}} />
            <p style={{fontSize:14.5,lineHeight:1.6,color:'var(--slate-200)',margin:'18px 0 0',maxWidth:280}}>
              Calm, accessible wellbeing apps, built for how neurodivergent minds actually work.
            </p>
          </div>
          {cols.map(([heading, links]) => (
            <div key={heading}>
              <div style={{fontFamily:'var(--font-display)',fontWeight:600,fontSize:14,color:'var(--sand-100)',marginBottom:14}}>{heading}</div>
              <div style={{display:'flex',flexDirection:'column',gap:10}}>
                {links.map(l => (
                  <a key={l} href={hrefs[l]||'#'} style={{fontSize:14,color:'var(--slate-200)',textDecoration:'none'}}>{l}</a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{borderTop:'1px solid rgba(255,255,255,.12)',paddingTop:22,paddingBottom:40,display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:16}}>
          <span style={{fontSize:13,color:'var(--slate-300)'}}>© 2026 Sael North. Inclusive and neurodiversity-affirming at every level.</span>
          <Image src="/saelnorth-star.png" alt="" width={26} height={26} style={{opacity:.7}} />
        </div>
      </div>
      <style>{`@media(max-width:680px){.sn-footer-grid{grid-template-columns:1fr 1fr!important;}}@media(max-width:400px){.sn-footer-grid{grid-template-columns:1fr!important;}}`}</style>
    </footer>
  );
}
