import { useState } from 'react';
import { X, UserPlus } from 'lucide-react';
import api from '../utils/api';
import toast from 'react-hot-toast';

export default function AddLeadModal({ onClose, onCreated }) {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', company: '', source: 'Website', message: '', followUpDate: ''
  });
  const [saving, setSaving] = useState(false);

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/leads', form);
      toast.success('Lead added!');
      onCreated();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add lead');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 24
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="fade-in" style={{
        background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16,
        padding: 32, width: '100%', maxWidth: 500, boxShadow: '0 24px 64px rgba(0,0,0,0.5)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 8, background: 'var(--accent-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <UserPlus size={16} color="var(--accent)" />
            </div>
            <div>
              <h2 style={{ fontSize: '1rem', fontWeight: 700 }}>Add New Lead</h2>
              <p style={{ fontSize: '0.75rem', color: 'var(--text3)' }}>Fill in the lead details</p>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'transparent', color: 'var(--text3)', padding: 6, borderRadius: 6, display: 'flex', alignItems: 'center' }}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text3)', marginBottom: 6, fontWeight: 500 }}>Full Name *</label>
              <input value={form.name} onChange={e => set('name', e.target.value)} placeholder="John Doe" required />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text3)', marginBottom: 6, fontWeight: 500 }}>Email *</label>
              <input type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="john@example.com" required />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text3)', marginBottom: 6, fontWeight: 500 }}>Phone</label>
              <input value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+91 98765 43210" />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text3)', marginBottom: 6, fontWeight: 500 }}>Company</label>
              <input value={form.company} onChange={e => set('company', e.target.value)} placeholder="Acme Inc." />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text3)', marginBottom: 6, fontWeight: 500 }}>Source</label>
              <select value={form.source} onChange={e => set('source', e.target.value)}>
                <option>Website</option><option>Referral</option><option>LinkedIn</option><option>Cold Outreach</option><option>Other</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text3)', marginBottom: 6, fontWeight: 500 }}>Follow-up Date</label>
              <input type="date" value={form.followUpDate} onChange={e => set('followUpDate', e.target.value)} />
            </div>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text3)', marginBottom: 6, fontWeight: 500 }}>Message / Notes</label>
            <textarea rows={3} value={form.message} onChange={e => set('message', e.target.value)} placeholder="Initial message or context…" style={{ resize: 'none' }} />
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
            <button type="button" onClick={onClose} style={{
              flex: 1, padding: '11px', borderRadius: 8, background: 'var(--surface2)',
              border: '1px solid var(--border)', color: 'var(--text2)', fontWeight: 500
            }}>Cancel</button>
            <button type="submit" disabled={saving} style={{
              flex: 2, padding: '11px', borderRadius: 8, background: 'var(--accent)',
              color: '#fff', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8
            }}>
              {saving ? <div style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTop: '2px solid #fff', borderRadius: '50%' }} className="spin" /> : null}
              Add Lead
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
