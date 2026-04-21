import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Plus, Trash2, Calendar, Mail, Phone, Building2, Globe } from 'lucide-react';
import api from '../utils/api';
import toast from 'react-hot-toast';

const STATUS_COLORS = {
  new: { bg: 'var(--blue-dim)', color: 'var(--blue)' },
  contacted: { bg: 'var(--yellow-dim)', color: 'var(--yellow)' },
  converted: { bg: 'var(--green-dim)', color: 'var(--green)' },
  lost: { bg: 'var(--red-dim)', color: 'var(--red)' },
};

export default function LeadDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lead, setLead] = useState(null);
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [addingNote, setAddingNote] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/leads/${id}`)
      .then(res => { setLead(res.data); setForm(res.data); })
      .catch(() => { toast.error('Lead not found'); navigate('/leads'); })
      .finally(() => setLoading(false));
  }, [id]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await api.put(`/leads/${id}`, form);
      setLead(res.data);
      setForm(res.data);
      toast.success('Lead updated!');
    } catch {
      toast.error('Failed to save');
    } finally {
      setSaving(false);
    }
  };

  const handleAddNote = async () => {
    if (!noteText.trim()) return;
    setAddingNote(true);
    try {
      const res = await api.post(`/leads/${id}/notes`, { text: noteText });
      setLead(res.data);
      setNoteText('');
      toast.success('Note added');
    } catch {
      toast.error('Failed to add note');
    } finally {
      setAddingNote(false);
    }
  };

  const handleDeleteNote = async (noteId) => {
    try {
      const res = await api.delete(`/leads/${id}/notes/${noteId}`);
      setLead(res.data);
      toast.success('Note deleted');
    } catch {
      toast.error('Failed to delete note');
    }
  };

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
      <div style={{ width: 28, height: 28, border: '3px solid var(--border)', borderTop: '3px solid var(--accent)', borderRadius: '50%' }} className="spin" />
    </div>
  );
  if (!lead) return null;

  const statusStyle = STATUS_COLORS[lead.status] || STATUS_COLORS.new;

  return (
    <div style={{ padding: '32px 36px', maxWidth: 900 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28 }}>
        <button onClick={() => navigate('/leads')} style={{
          display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', borderRadius: 8,
          background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text2)', fontSize: '0.875rem'
        }}>
          <ArrowLeft size={15} /> Back
        </button>
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: '1.4rem', fontWeight: 700, letterSpacing: '-0.03em' }}>{lead.name}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 4 }}>
            <span style={{
              padding: '2px 10px', borderRadius: 99, fontSize: '0.72rem', fontWeight: 600,
              background: statusStyle.bg, color: statusStyle.color, textTransform: 'capitalize'
            }}>{lead.status}</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text3)', display: 'flex', alignItems: 'center', gap: 4 }}>
              <Calendar size={12} /> {new Date(lead.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
            </span>
          </div>
        </div>
        <button onClick={handleSave} disabled={saving} style={{
          display: 'flex', alignItems: 'center', gap: 8, padding: '10px 18px',
          borderRadius: 8, background: 'var(--accent)', color: '#fff', fontWeight: 600, fontSize: '0.875rem'
        }}>
          {saving ? <div style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTop: '2px solid #fff', borderRadius: '50%' }} className="spin" /> : <Save size={15} />}
          Save
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 20 }}>
        {/* Left: Edit Form */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 24 }}>
            <h2 style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text2)', marginBottom: 18, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Lead Info</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {[
                { label: 'Full Name', key: 'name', icon: null },
                { label: 'Email', key: 'email', icon: null },
                { label: 'Phone', key: 'phone', icon: null },
                { label: 'Company', key: 'company', icon: null },
              ].map(({ label, key }) => (
                <div key={key}>
                  <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text3)', marginBottom: 6, fontWeight: 500 }}>{label}</label>
                  <input value={form[key] || ''} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} />
                </div>
              ))}
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text3)', marginBottom: 6, fontWeight: 500 }}>Source</label>
                <select value={form.source || 'Website'} onChange={e => setForm(p => ({ ...p, source: e.target.value }))}>
                  <option>Website</option><option>Referral</option><option>LinkedIn</option><option>Cold Outreach</option><option>Other</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text3)', marginBottom: 6, fontWeight: 500 }}>Status</label>
                <select value={form.status || 'new'} onChange={e => setForm(p => ({ ...p, status: e.target.value }))}>
                  <option value="new">New</option><option value="contacted">Contacted</option><option value="converted">Converted</option><option value="lost">Lost</option>
                </select>
              </div>
              <div style={{ gridColumn: '1/-1' }}>
                <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text3)', marginBottom: 6, fontWeight: 500 }}>Follow-up Date</label>
                <input type="date" value={form.followUpDate ? form.followUpDate.slice(0, 10) : ''} onChange={e => setForm(p => ({ ...p, followUpDate: e.target.value }))} />
              </div>
              <div style={{ gridColumn: '1/-1' }}>
                <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text3)', marginBottom: 6, fontWeight: 500 }}>Initial Message</label>
                <textarea rows={3} value={form.message || ''} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} style={{ resize: 'vertical' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Notes */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Quick info */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
            <h2 style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text2)', marginBottom: 14, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Contact</h2>
            {[
              { icon: Mail, val: lead.email },
              { icon: Phone, val: lead.phone || 'Not provided' },
              { icon: Building2, val: lead.company || 'Not provided' },
              { icon: Globe, val: lead.source },
            ].map(({ icon: Icon, val }, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10, fontSize: '0.82rem', color: 'var(--text2)' }}>
                <Icon size={13} color="var(--text3)" />{val}
              </div>
            ))}
            {lead.followUpDate && (
              <div style={{ marginTop: 10, padding: '8px 12px', borderRadius: 8, background: 'var(--yellow-dim)', border: '1px solid rgba(234,179,8,0.2)', fontSize: '0.78rem', color: 'var(--yellow)' }}>
                📅 Follow-up: {new Date(lead.followUpDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
              </div>
            )}
          </div>

          {/* Notes */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 20, flex: 1 }}>
            <h2 style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text2)', marginBottom: 14, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Notes ({lead.notes?.length || 0})
            </h2>

            {/* Add note */}
            <div style={{ marginBottom: 16 }}>
              <textarea rows={2} value={noteText} onChange={e => setNoteText(e.target.value)}
                placeholder="Add a follow-up note…" style={{ resize: 'none', marginBottom: 8 }} />
              <button onClick={handleAddNote} disabled={addingNote || !noteText.trim()} style={{
                display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', borderRadius: 8,
                background: noteText.trim() ? 'var(--accent)' : 'var(--surface2)',
                color: noteText.trim() ? '#fff' : 'var(--text3)',
                fontWeight: 500, fontSize: '0.8rem', width: '100%', justifyContent: 'center'
              }}>
                <Plus size={14} /> Add Note
              </button>
            </div>

            {/* Notes list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxHeight: 320, overflowY: 'auto' }}>
              {lead.notes?.length === 0 && (
                <div style={{ fontSize: '0.8rem', color: 'var(--text3)', textAlign: 'center', padding: '16px 0' }}>No notes yet</div>
              )}
              {[...( lead.notes || [])].reverse().map(note => (
                <div key={note._id} style={{
                  padding: '10px 12px', borderRadius: 8, background: 'var(--surface2)',
                  border: '1px solid var(--border)', fontSize: '0.82rem', color: 'var(--text)',
                  position: 'relative'
                }}>
                  <p style={{ lineHeight: 1.5, marginBottom: 6, paddingRight: 20 }}>{note.text}</p>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text3)' }}>
                    {new Date(note.createdAt).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                  </div>
                  <button onClick={() => handleDeleteNote(note._id)} style={{
                    position: 'absolute', top: 8, right: 8, background: 'transparent',
                    color: 'var(--text3)', padding: 4, borderRadius: 4, display: 'flex', alignItems: 'center'
                  }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--red)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text3)'}
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
