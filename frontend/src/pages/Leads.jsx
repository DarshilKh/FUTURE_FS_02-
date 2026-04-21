import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Filter, ChevronRight, Trash2, RefreshCw } from 'lucide-react';
import api from '../utils/api';
import toast from 'react-hot-toast';
import AddLeadModal from '../components/AddLeadModal';

const STATUS_COLORS = {
  new: { bg: 'var(--blue-dim)', color: 'var(--blue)' },
  contacted: { bg: 'var(--yellow-dim)', color: 'var(--yellow)' },
  converted: { bg: 'var(--green-dim)', color: 'var(--green)' },
  lost: { bg: 'var(--red-dim)', color: 'var(--red)' },
};

const StatusBadge = ({ status }) => {
  const s = STATUS_COLORS[status] || STATUS_COLORS.new;
  return (
    <span style={{
      padding: '3px 10px', borderRadius: 99, fontSize: '0.72rem', fontWeight: 600,
      background: s.bg, color: s.color, textTransform: 'capitalize', letterSpacing: '0.02em'
    }}>{status}</span>
  );
};

export default function Leads() {
  const [leads, setLeads] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sourceFilter, setSourceFilter] = useState('');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page, limit: 15 });
      if (search) params.set('search', search);
      if (statusFilter) params.set('status', statusFilter);
      if (sourceFilter) params.set('source', sourceFilter);
      const res = await api.get(`/leads?${params}`);
      setLeads(res.data.leads);
      setTotal(res.data.total);
      setPages(res.data.pages);
    } catch {
      toast.error('Failed to load leads');
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, sourceFilter, page]);

  useEffect(() => { fetchLeads(); }, [fetchLeads]);

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (!confirm('Delete this lead?')) return;
    try {
      await api.delete(`/leads/${id}`);
      toast.success('Lead deleted');
      fetchLeads();
    } catch {
      toast.error('Failed to delete');
    }
  };

  const handleStatusChange = async (e, id, status) => {
    e.stopPropagation();
    try {
      await api.patch(`/leads/${id}/status`, { status });
      toast.success('Status updated');
      setLeads(prev => prev.map(l => l._id === id ? { ...l, status } : l));
    } catch {
      toast.error('Failed to update status');
    }
  };

  return (
    <div style={{ padding: '32px 36px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 700, letterSpacing: '-0.03em', marginBottom: 4 }}>Leads</h1>
          <p style={{ color: 'var(--text2)', fontSize: '0.875rem' }}>{total} total leads</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={fetchLeads} title="Refresh" style={{
            padding: '9px 12px', borderRadius: 8, background: 'var(--surface)',
            border: '1px solid var(--border)', color: 'var(--text2)', display: 'flex', alignItems: 'center'
          }}>
            <RefreshCw size={15} />
          </button>
          <button onClick={() => setShowModal(true)} style={{
            display: 'flex', alignItems: 'center', gap: 8, padding: '9px 16px',
            borderRadius: 8, background: 'var(--accent)', color: '#fff', fontWeight: 600, fontSize: '0.875rem'
          }}>
            <Plus size={16} /> Add Lead
          </button>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: '1 1 240px' }}>
          <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text3)' }} />
          <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search by name, email, company…" style={{ paddingLeft: 34 }} />
        </div>
        <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1); }}
          style={{ flex: '0 0 160px' }}>
          <option value="">All Status</option>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="converted">Converted</option>
          <option value="lost">Lost</option>
        </select>
        <select value={sourceFilter} onChange={e => { setSourceFilter(e.target.value); setPage(1); }}
          style={{ flex: '0 0 160px' }}>
          <option value="">All Sources</option>
          <option value="Website">Website</option>
          <option value="Referral">Referral</option>
          <option value="LinkedIn">LinkedIn</option>
          <option value="Cold Outreach">Cold Outreach</option>
          <option value="Other">Other</option>
        </select>
      </div>

      {/* Table */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
        {/* Table header */}
        <div style={{
          display: 'grid', gridTemplateColumns: '2fr 2fr 1fr 1fr 1fr 80px 40px',
          padding: '12px 20px', borderBottom: '1px solid var(--border)',
          fontSize: '0.72rem', color: 'var(--text3)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em'
        }}>
          <span>Name</span><span>Email</span><span>Source</span><span>Status</span><span>Date</span><span>Change Status</span><span></span>
        </div>

        {loading ? (
          <div style={{ padding: 40, textAlign: 'center' }}>
            <div style={{ width: 24, height: 24, border: '3px solid var(--border)', borderTop: '3px solid var(--accent)', borderRadius: '50%', margin: '0 auto' }} className="spin" />
          </div>
        ) : leads.length === 0 ? (
          <div style={{ padding: '48px 20px', textAlign: 'center', color: 'var(--text3)', fontSize: '0.875rem' }}>
            No leads found. Add your first lead!
          </div>
        ) : leads.map((lead, i) => (
          <div key={lead._id} onClick={() => navigate(`/leads/${lead._id}`)} style={{
            display: 'grid', gridTemplateColumns: '2fr 2fr 1fr 1fr 1fr 80px 40px',
            padding: '14px 20px', borderBottom: i < leads.length - 1 ? '1px solid var(--border)' : 'none',
            alignItems: 'center', cursor: 'pointer', transition: 'background 0.15s'
          }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--surface2)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <div>
              <div style={{ fontWeight: 500, fontSize: '0.875rem' }}>{lead.name}</div>
              {lead.company && <div style={{ fontSize: '0.75rem', color: 'var(--text3)' }}>{lead.company}</div>}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text2)', fontFamily: 'var(--mono)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', paddingRight: 8 }}>{lead.email}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text2)' }}>{lead.source}</div>
            <div><StatusBadge status={lead.status} /></div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text3)' }}>{new Date(lead.createdAt).toLocaleDateString()}</div>
            <select value={lead.status} onClick={e => e.stopPropagation()}
              onChange={e => handleStatusChange(e, lead._id, e.target.value)}
              style={{ fontSize: '0.75rem', padding: '4px 8px' }}>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="converted">Converted</option>
              <option value="lost">Lost</option>
            </select>
            <button onClick={e => handleDelete(e, lead._id)} style={{
              background: 'transparent', color: 'var(--text3)', padding: 6, borderRadius: 6, display: 'flex', alignItems: 'center',
              transition: 'all 0.15s'
            }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--red)'; e.currentTarget.style.background = 'var(--red-dim)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--text3)'; e.currentTarget.style.background = 'transparent'; }}
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {pages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 20 }}>
          {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
            <button key={p} onClick={() => setPage(p)} style={{
              width: 34, height: 34, borderRadius: 8, fontSize: '0.85rem', fontWeight: 500,
              background: p === page ? 'var(--accent)' : 'var(--surface)',
              color: p === page ? '#fff' : 'var(--text2)',
              border: '1px solid var(--border)'
            }}>{p}</button>
          ))}
        </div>
      )}

      {showModal && <AddLeadModal onClose={() => setShowModal(false)} onCreated={fetchLeads} />}
    </div>
  );
}
