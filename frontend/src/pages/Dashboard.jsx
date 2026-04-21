import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, TrendingUp, PhoneCall, XCircle, BarChart2, ArrowRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import api from '../utils/api';

const StatCard = ({ icon: Icon, label, value, color, dim, suffix }) => (
  <div className="fade-in" style={{
    background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12,
    padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 16
  }}>
    <div style={{
      width: 44, height: 44, borderRadius: 10, background: dim,
      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
    }}>
      <Icon size={20} color={color} />
    </div>
    <div>
      <div style={{ fontSize: '0.78rem', color: 'var(--text3)', marginBottom: 2 }}>{label}</div>
      <div style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.03em', color }}>
        {value}{suffix}
      </div>
    </div>
  </div>
);

const COLORS = ['#6c63ff', '#22c55e', '#eab308', '#ef4444'];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px 12px', fontSize: '0.8rem' }}>
      <div style={{ color: 'var(--text2)', marginBottom: 2 }}>{label}</div>
      <div style={{ color: 'var(--accent)', fontWeight: 600 }}>{payload[0].value} leads</div>
    </div>
  );
};

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/analytics/summary')
      .then(res => setStats(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
      <div style={{ width: 28, height: 28, border: '3px solid var(--border)', borderTop: '3px solid var(--accent)', borderRadius: '50%' }} className="spin" />
    </div>
  );

  const pieData = [
    { name: 'New', value: stats?.new || 0 },
    { name: 'Contacted', value: stats?.contacted || 0 },
    { name: 'Converted', value: stats?.converted || 0 },
    { name: 'Lost', value: stats?.lost || 0 },
  ].filter(d => d.value > 0);

  const barData = (stats?.recentLeads || []).map(d => ({
    date: d._id.slice(5),
    leads: d.count
  }));

  return (
    <div style={{ padding: '32px 36px', maxWidth: 1100 }}>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 700, letterSpacing: '-0.03em', marginBottom: 4 }}>Dashboard</h1>
        <p style={{ color: 'var(--text2)', fontSize: '0.875rem' }}>Overview of your lead pipeline</p>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 32 }}>
        <StatCard icon={Users} label="Total Leads" value={stats?.total || 0} color="var(--accent)" dim="var(--accent-glow)" />
        <StatCard icon={BarChart2} label="New" value={stats?.new || 0} color="var(--blue)" dim="var(--blue-dim)" />
        <StatCard icon={PhoneCall} label="Contacted" value={stats?.contacted || 0} color="var(--yellow)" dim="var(--yellow-dim)" />
        <StatCard icon={TrendingUp} label="Converted" value={stats?.converted || 0} color="var(--green)" dim="var(--green-dim)" />
        <StatCard icon={XCircle} label="Lost" value={stats?.lost || 0} color="var(--red)" dim="var(--red-dim)" />
        <StatCard icon={TrendingUp} label="Conversion Rate" value={stats?.conversionRate || 0} suffix="%" color="var(--green)" dim="var(--green-dim)" />
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20, marginBottom: 32 }}>
        {/* Bar Chart */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 24 }}>
          <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: 20, color: 'var(--text2)' }}>Leads — Last 7 Days</h3>
          {barData.length === 0 ? (
            <div style={{ height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text3)', fontSize: '0.85rem' }}>
              No data yet
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={barData} barCategoryGap="30%">
                <XAxis dataKey="date" tick={{ fill: 'var(--text3)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--text3)', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(108,99,255,0.06)' }} />
                <Bar dataKey="leads" fill="var(--accent)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Pie Chart */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 24 }}>
          <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: 20, color: 'var(--text2)' }}>Status Breakdown</h3>
          {pieData.length === 0 ? (
            <div style={{ height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text3)', fontSize: '0.85rem' }}>
              No data yet
            </div>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={140}>
                <PieChart>
                  <Pie data={pieData} dataKey="value" cx="50%" cy="50%" outerRadius={60} strokeWidth={0}>
                    {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip formatter={(v, n) => [v, n]} contentStyle={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, fontSize: '0.8rem' }} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 12px', marginTop: 8 }}>
                {pieData.map((d, i) => (
                  <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.75rem', color: 'var(--text2)' }}>
                    <div style={{ width: 8, height: 8, borderRadius: 2, background: COLORS[i] }} />
                    {d.name} ({d.value})
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Source breakdown */}
      {stats?.bySource?.length > 0 && (
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 24, marginBottom: 32 }}>
          <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: 16, color: 'var(--text2)' }}>Leads by Source</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {stats.bySource.map(s => (
              <div key={s._id} style={{
                padding: '6px 14px', borderRadius: 99, background: 'var(--surface2)',
                border: '1px solid var(--border)', fontSize: '0.8rem', color: 'var(--text2)'
              }}>
                {s._id} <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{s.count}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CTA */}
      <button onClick={() => navigate('/leads')} style={{
        display: 'flex', alignItems: 'center', gap: 8, padding: '12px 20px',
        borderRadius: 8, background: 'var(--accent)', color: '#fff',
        fontWeight: 600, fontSize: '0.875rem', transition: 'opacity 0.2s'
      }}
        onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
        onMouseLeave={e => e.currentTarget.style.opacity = '1'}
      >
        View All Leads <ArrowRight size={16} />
      </button>
    </div>
  );
}
