import { Feather, ListChecks, Sparkles } from 'lucide-react';

export default function TrustStrip() {
  return (
    <div style={{
      borderTop: '1px solid var(--border-soft)',
      borderBottom: '1px solid var(--border-soft)',
      background: 'var(--surface-card)',
      padding: '18px 0',
    }}>
      <div className="sn-container" style={{
        display: 'flex', alignItems: 'center', gap: 24,
        flexWrap: 'wrap', justifyContent: 'center',
      }}>
        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
          The Sael North family
        </span>
        {[
          { Icon: Feather, label: 'Wise Mind' },
          { Icon: ListChecks, label: 'Mirian' },
        ].map(({ Icon, label }) => (
          <span key={label} style={{
            display: 'inline-flex', alignItems: 'center', gap: 7,
            fontSize: 'var(--text-sm)', fontWeight: 500,
            color: 'var(--text-body)', padding: '6px 14px',
            background: 'var(--surface-card-alt)',
            border: '1px solid var(--border-default)',
            borderRadius: 'var(--radius-pill)',
          }}>
            <Icon size={14} style={{ color: 'var(--sage-500)' }} /> {label}
          </span>
        ))}
        <span style={{ color: 'var(--border-strong)', fontSize: 18 }}>·</span>
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: 7,
          fontSize: 'var(--text-sm)', fontWeight: 500, color: 'var(--text-muted)',
          padding: '6px 14px', background: 'var(--surface-sunken)',
          border: '1px solid var(--border-soft)', borderRadius: 'var(--radius-pill)',
        }}>
          <Sparkles size={14} /> More, gently coming
        </span>
      </div>
    </div>
  );
}
