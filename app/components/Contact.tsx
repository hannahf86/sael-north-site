'use client';
import { useState } from 'react';
import { Mail, MapPin, Clock, Briefcase, Camera, AtSign, CheckCircle2, Send } from 'lucide-react';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [audience, setAudience] = useState('user');
  const [errors, setErrors] = useState<Record<string,boolean>>({});
  const [form, setForm] = useState({ name:'', email:'', message:'' });

  function handle(e: React.FormEvent) {
    e.preventDefault();
    const err: Record<string,boolean> = {};
    if (!form.name.trim()) err.name = true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) err.email = true;
    if (!form.message.trim()) err.message = true;
    setErrors(err);
    if (!Object.keys(err).length) setSent(true);
  }

  return (
    <section id="contact" style={{background:'var(--surface-canvas)',borderTop:'1px solid var(--border-soft)',padding:'88px 0'}}>
      <div className="sn-container">
        <div style={{display:'grid',gridTemplateColumns:'.9fr 1.1fr',gap:60,alignItems:'start'}} className="sn-contact-grid">

          {/* Aside */}
          <div className="sn-reveal in">
            <span className="sn-eyebrow">Get in touch</span>
            <h2 style={{fontSize:40,letterSpacing:'-.02em',marginTop:14,marginBottom:16}}>We'd love to hear from you</h2>
            <p style={{fontSize:17,lineHeight:1.65,maxWidth:'42ch'}}>Whether you're curious about the apps, a clinician, or exploring a partnership — write whenever you're ready. There's no wrong way to reach out.</p>
            <div style={{display:'flex',flexDirection:'column',gap:14,marginTop:24}}>
              {[[Mail,'hello@saelnorth.com','mailto:hello@saelnorth.com'],[MapPin,'Made in the UK · remote-first',null],[Clock,"We reply within a few days — unhurried, but we do reply.",null]].map(([Icon,text,href]:any,i) => (
                <div key={i} style={{display:'flex',alignItems:'center',gap:13}}>
                  <Icon size={20} style={{color:'var(--sage-600)',flexShrink:0}} />
                  {href ? <a href={href} style={{fontSize:'var(--text-base)',color:'var(--text-body)'}}>{text}</a>
                        : <span style={{fontSize:'var(--text-base)',color:'var(--text-body)'}}>{text}</span>}
                </div>
              ))}
            </div>
            <div style={{display:'flex',gap:10,marginTop:24}}>
              {[[Briefcase,'LinkedIn'],[Camera,'Instagram'],[AtSign,'Bluesky']].map(([Icon,label]:any) => (
                <a key={label} href="#" aria-label={label} className="sn-iconbtn sn-iconbtn--md">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="sn-card sn-reveal in" style={{background:'var(--surface-card-alt)',padding:34,borderRadius:'var(--radius-xl)'}}>
            {!sent ? (
              <form onSubmit={handle} noValidate>
                {/* Audience */}
                <div className="sn-field" style={{marginBottom:20}}>
                  <div className="sn-field__label">What brings you here? <span style={{fontWeight:400,color:'var(--text-subtle)'}}>— optional</span></div>
                  <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
                    {[{v:'user',l:"I use the apps"},{v:'clinician',l:"I'm a clinician"},{v:'partner',l:"A partnership"}].map(opt => (
                      <button type="button" key={opt.v} onClick={() => setAudience(opt.v)} style={{flex:1,minWidth:110,padding:'11px 12px',borderRadius:'var(--radius-md)',border:`1.5px solid ${audience===opt.v?'var(--sage-600)':'var(--border-default)'}`,background:audience===opt.v?'var(--sage-600)':'transparent',cursor:'pointer',fontFamily:'var(--font-body)',fontSize:'var(--text-sm)',fontWeight:500,color:audience===opt.v?'#fff':'var(--text-body)',transition:'var(--transition-base)'}}>
                        {opt.l}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name */}
                <div className="sn-field" style={{marginBottom:18}}>
                  <label htmlFor="c-name" className="sn-field__label">Your name</label>
                  <input id="c-name" type="text" className={`sn-input${errors.name?' sn-input--invalid':''}`} placeholder="What should we call you?" value={form.name} onChange={e=>{setForm({...form,name:e.target.value});if(e.target.value.trim())setErrors({...errors,name:false});}} />
                  {errors.name && <div className="sn-field__error">A name helps us reply warmly — mind adding one?</div>}
                </div>

                {/* Email */}
                <div className="sn-field" style={{marginBottom:18}}>
                  <label htmlFor="c-email" className="sn-field__label">Email</label>
                  <input id="c-email" type="email" className={`sn-input${errors.email?' sn-input--invalid':''}`} placeholder="you@example.com" value={form.email} onChange={e=>{setForm({...form,email:e.target.value});if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.target.value))setErrors({...errors,email:false});}} />
                  {errors.email && <div className="sn-field__error">That doesn't look quite right — mind checking it?</div>}
                </div>

                {/* Message */}
                <div className="sn-field" style={{marginBottom:22}}>
                  <label htmlFor="c-msg" className="sn-field__label">Your message</label>
                  <textarea id="c-msg" className={`sn-textarea${errors.message?' sn-textarea--invalid':''}`} placeholder="Tell us whatever you'd like us to know. No need to polish it." value={form.message} onChange={e=>{setForm({...form,message:e.target.value});if(e.target.value.trim())setErrors({...errors,message:false});}} />
                  {errors.message && <div className="sn-field__error">A line or two is plenty — we just need somewhere to start.</div>}
                </div>

                <button type="submit" className="sn-btn sn-btn--primary sn-btn--lg sn-btn--block">
                  Send message <Send size={18} />
                </button>
              </form>
            ) : (
              <div style={{textAlign:'center',padding:'24px 0'}}>
                <CheckCircle2 size={52} style={{color:'var(--sage-600)',margin:'0 auto 16px'}} />
                <h3 style={{fontSize:'var(--text-xl)',margin:'0 0 8px'}}>Thank you — message received.</h3>
                <p style={{color:'var(--text-body)',margin:0}}>We'll get back to you within a few days. Take care until then.</p>
              </div>
            )}
          </div>

        </div>
      </div>
      <style>{`@media(max-width:760px){.sn-contact-grid{grid-template-columns:1fr!important;gap:40px!important;}}`}</style>
    </section>
  );
}
