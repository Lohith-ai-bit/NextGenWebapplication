import React, { useEffect, useState } from 'react';
import API from '../api/client';
import KpiCard    from '../components/KpiCard';
import IncidentRow from '../components/IncidentRow';

export default function Incidents() {
  const [data,    setData]    = useState({ incidents:[], total:0 });
  const [filter,  setFilter]  = useState('');
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState('');

  const load = (sev = '') => {
    setLoading(true);
    const params = sev ? `?severity=${sev}` : '';
    API.get(`/incidents${params}`).then(r => setData(r.data))
      .catch(() => setError('Failed to load incidents'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const { incidents } = data;
  const critical = incidents.filter(i => i.severity === 'critical').length;
  const high     = incidents.filter(i => i.severity === 'high').length;
  const medium   = incidents.filter(i => i.severity === 'medium').length;
  const resolved = incidents.filter(i => i.status  === 'resolved').length;

  const filters = ['', 'critical', 'high', 'medium', 'low'];

  return (
    <>
      <div className="section-title">Active Incidents</div>
      <div className="kpi-grid">
        <KpiCard label="Critical"       value={critical} color="red"   />
        <KpiCard label="High"           value={high}     color="amber" />
        <KpiCard label="Medium"         value={medium}   color="blue"  />
        <KpiCard label="Resolved Today" value={resolved} color="green" />
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">Incident Registry</div>
          <div style={{ display:'flex', gap:6 }}>
            {filters.map(f => (
              <button
                key={f || 'all'}
                className={`btn ${filter === f ? 'btn-primary' : ''}`}
                style={{ fontSize:10, padding:'3px 10px' }}
                onClick={() => { setFilter(f); load(f); }}
              >
                {f ? f.charAt(0).toUpperCase() + f.slice(1) : 'All'}
              </button>
            ))}
          </div>
        </div>

        {error   && <div className="error-box">{error}</div>}
        {loading ? <div className="loader"><div className="spinner" /></div>
          : incidents.length === 0
            ? <div className="empty-state">No incidents found.</div>
            : <div className="incident-list">
                {incidents.map(inc => <IncidentRow key={inc.id} incident={inc} showBadge />)}
              </div>
        }
      </div>
    </>
  );
}
