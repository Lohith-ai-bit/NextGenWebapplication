import React, { useEffect, useState } from 'react';
import API   from '../api/client';
import KpiCard from '../components/KpiCard';
import Badge   from '../components/Badge';

function timeAgo(str) {
  const d = (Date.now() - new Date(str).getTime()) / 60000;
  if (d < 1)    return 'Just now';
  if (d < 60)   return `${Math.floor(d)}m ago`;
  if (d < 1440) return `${Math.floor(d/60)}h ago`;
  return `${Math.floor(d/1440)}d ago`;
}

const PRIORITY_COLOR = { urgent:'amber', review:'blue', normal:'purple', pending:'purple' };

export default function Resources() {
  const [resources,  setResources]  = useState([]);
  const [approvals,  setApprovals]  = useState([]);
  const [loading,    setLoading]    = useState(true);

  const load = () => Promise.all([
    API.get('/resources'),
    API.get('/resources/approvals'),
  ]).then(([r, a]) => { setResources(r.data); setApprovals(a.data); })
    .finally(() => setLoading(false));

  useEffect(() => { load(); }, []);

  const handleApproval = (id, status) =>
    API.patch(`/resources/approvals/${id}`, { status }).then(load);

  const pending = approvals.filter(a => a.status === 'pending');

  if (loading) return <div className="loader"><div className="spinner" /></div>;

  return (
    <>
      <div className="section-title">Resource Management</div>
      <div className="kpi-grid">
        <KpiCard label="Total Responders"  value="1,284"  color="blue"  />
        <KpiCard label="Relief Camps"      value={resources.find(r=>r.name==='Relief Camps')?.total || 22} color="green" />
        <KpiCard label="Aid Packages"      value="42,610" color="amber" />
        <KpiCard label="Pending Approvals" value={pending.length} color="red" />
      </div>

      <div className="grid-eq">
        {/* Asset Inventory */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Asset Inventory</div>
            <Badge color="blue">Real-time</Badge>
          </div>
          {resources.map(r => (
            <div key={r.id} className="resource-row">
              <div className="res-icon">{r.icon}</div>
              <div className="res-info">
                <div className="res-name">{r.name}</div>
                <div className="res-loc">Deployed: {r.deployed.toLocaleString()} · Standby: {r.standby.toLocaleString()}{r.maintenance > 0 ? ` · Maint: ${r.maintenance}` : ''}</div>
              </div>
              <div className="res-count">{r.total.toLocaleString()}</div>
            </div>
          ))}
        </div>

        {/* Pending Approvals */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Pending Approvals</div>
            <Badge color="amber">Manager Queue</Badge>
          </div>
          {pending.length === 0
            ? <div className="empty-state">No pending approvals 🎉</div>
            : approvals.filter(a => a.status === 'pending').map(a => (
              <div key={a.id} className="approval-card" style={{ borderLeft:`3px solid ${a.priority==='urgent'?'#f59e0b':a.priority==='review'?'#3b82f6':'#64748b'}` }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:4 }}>
                  <div style={{ fontSize:12, color:'#e2e8f0' }}>{a.item}</div>
                  <Badge color={PRIORITY_COLOR[a.priority] || 'purple'}>{a.priority.charAt(0).toUpperCase()+a.priority.slice(1)}</Badge>
                </div>
                <div style={{ fontSize:10, color:'#475569', marginBottom:8 }}>
                  Requested by: {a.requester} · {timeAgo(a.requested_at)}
                </div>
                <div style={{ display:'flex', gap:6 }}>
                  <button className="btn btn-success" onClick={() => handleApproval(a.id, 'approved')}>Approve</button>
                  <button className="btn btn-danger"  onClick={() => handleApproval(a.id, 'rejected')}>Reject</button>
                </div>
              </div>
          ))}
        </div>
      </div>
    </>
  );
}
