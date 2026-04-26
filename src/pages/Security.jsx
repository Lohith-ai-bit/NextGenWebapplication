import React, { useEffect, useState } from 'react';
import API         from '../api/client';
import KpiCard     from '../components/KpiCard';
import ThreatMeter from '../components/ThreatMeter';
import Badge       from '../components/Badge';

export default function Security() {
  const [data,    setData]    = useState(null);
  const [arch,    setArch]    = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([API.get('/security/threats'), API.get('/security/architecture')])
      .then(([t, a]) => { setData(t.data); setArch(a.data); })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loader"><div className="spinner" /></div>;

  const STATUS_BADGE = { active:'green', partial:'amber' };

  return (
    <>
      <div className="section-title">Security & Threat Detection</div>
      <div className="kpi-grid">
        <KpiCard label="Threats Blocked"      value={data?.threatsBlocked?.toLocaleString()} sub={`↑ Today: ${data?.newToday}`} subType="up"      color="red"   />
        <KpiCard label="Auth Requests"         value={data?.authRequests?.toLocaleString()}   sub="JWT verified"  subType="neutral" color="blue"  />
        <KpiCard label="Uptime (30d)"          value={`${data?.uptime}%`}                     sub="↑ SLA met"     subType="up"      color="green" />
        <KpiCard label="Encrypted Transfers"   value={`${data?.encryptedTransfers}%`}         sub="AES-256 + TLS" subType="neutral" color="amber" />
      </div>

      <div className="grid-eq">
        {/* AI Threat Engine */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">AI Threat Detection Engine</div>
            <Badge color="purple">Zero Trust</Badge>
          </div>
          <div style={{ marginBottom:12, padding:10, background:'#0f1623', borderRadius:8, borderLeft:'3px solid #8b5cf6' }}>
            <div style={{ fontSize:11, color:'#a78bfa', marginBottom:4 }}>Zero Trust Architecture Active</div>
            <div style={{ fontSize:10, color:'#475569' }}>Every request verified — never assumed trusted. Least privilege enforced.</div>
          </div>
          {data?.threats?.map(t => (
            <ThreatMeter key={t.id} {...t} />
          ))}
        </div>

        {/* Security Architecture */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Security Architecture</div>
            <Badge color="green">OWASP Compliant</Badge>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
            {arch.map(a => (
              <div key={a.title} style={{ display:'flex', alignItems:'center', gap:10, padding:10, background:'#0f1623', borderRadius:8 }}>
                <div style={{ fontSize:18 }}>{a.icon}</div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:12, color:'#e2e8f0' }}>{a.title}</div>
                  <div style={{ fontSize:10, color:'#475569', marginTop:2 }}>{a.desc}</div>
                </div>
                <Badge color={STATUS_BADGE[a.status] || 'blue'}>{a.status.charAt(0).toUpperCase()+a.status.slice(1)}</Badge>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
