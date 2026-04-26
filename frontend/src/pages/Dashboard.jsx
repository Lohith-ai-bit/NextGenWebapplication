import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import API from '../api/client';
import KpiCard    from '../components/KpiCard';
import IncidentRow from '../components/IncidentRow';
import ThreatMeter from '../components/ThreatMeter';
import Badge      from '../components/Badge';

const MONTHS = ['J','F','M','A','M','J','J','A','S','O','N','D'];

export default function Dashboard() {
  const [kpis,      setKpis]      = useState(null);
  const [incidents, setIncidents] = useState([]);
  const [loading,   setLoading]   = useState(true);

  useEffect(() => {
    Promise.all([
      API.get('/dashboard/kpis'),
      API.get('/incidents?limit=4&status=active'),
    ]).then(([k, i]) => {
      setKpis(k.data);
      setIncidents(i.data.incidents);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loader"><div className="spinner" /></div>;

  const chartData = kpis?.monthlyOps?.map((v, i) => ({ month: MONTHS[i], ops: v })) || [];
  const maxOps = Math.max(...(kpis?.monthlyOps || [1]));

  return (
    <>
      <div className="section-title">Live Overview</div>

      <div className="kpi-grid">
        <KpiCard label="Active Disasters"    value={kpis?.activeDisasters}    sub={`↑ ${kpis?.newToday} new today`} subType="up"   icon="🌊" color="blue" />
        <KpiCard label="Responders Deployed" value={kpis?.respondersDeployed?.toLocaleString()} sub="↑ 94 dispatched"    subType="up"      icon="👤" color="green" />
        <KpiCard label="Aid Packages Sent"   value={kpis?.aidPackagesSent?.toLocaleString()}    sub="Last 30 days"       subType="neutral" icon="📦" color="amber" />
        <KpiCard label="Critical Alerts"     value={kpis?.criticalAlerts}     sub="↑ Requires attention" subType="down"  icon="🆘" color="red" />
      </div>

      <div className="grid-2">
        {/* Monthly operations bar chart */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Monthly Relief Operations</div>
            <Badge color="blue">2025</Badge>
          </div>
          <ResponsiveContainer width="100%" height={130}>
            <BarChart data={chartData} barCategoryGap="20%">
              <XAxis dataKey="month" tick={{ fill:'#475569', fontSize:9 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background:'#1e293b', border:'.5px solid rgba(255,255,255,.1)', borderRadius:8, fontSize:11 }}
                labelStyle={{ color:'#94a3b8' }}
                itemStyle={{ color:'#60a5fa' }}
              />
              <Bar dataKey="ops" radius={[3,3,0,0]}>
                {chartData.map((entry, i) => (
                  <Cell key={i} fill={entry.ops === maxOps ? '#3b82f6' : '#1e3a5f'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Disaster distribution */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Disaster Distribution</div>
            <Badge color="amber">Live</Badge>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:10, marginTop:4 }}>
            {kpis?.disasterDistribution?.map(d => (
              <div key={d.name}>
                <div style={{ display:'flex', justifyContent:'space-between', fontSize:11, color:'#94a3b8', marginBottom:4 }}>
                  <span>{d.name}</span>
                  <span style={{ color: d.color }}>{d.value}%</span>
                </div>
                <div style={{ height:6, background:'#0f1623', borderRadius:3 }}>
                  <div style={{ height:'100%', width:`${d.value}%`, background:`linear-gradient(90deg,${d.color},${d.color}aa)`, borderRadius:3, transition:'width 1s ease' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid-3">
        {/* Recent incidents */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Recent Incidents</div>
            <Badge color="red">{kpis?.criticalAlerts} Critical</Badge>
          </div>
          <div className="incident-list">
            {incidents.map(inc => <IncidentRow key={inc.id} incident={inc} />)}
          </div>
        </div>

        {/* AI Threat Score */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">AI Threat Score</div>
            <Badge color="purple">ML Model v3</Badge>
          </div>
          <div style={{ textAlign:'center', padding:'8px 0 12px' }}>
            <div style={{ fontSize:42, fontWeight:600, color:'#f87171', lineHeight:1 }}>78</div>
            <div style={{ fontSize:11, color:'#64748b', marginTop:4 }}>/ 100 · High Risk</div>
            <div style={{ display:'inline-flex', alignItems:'center', gap:6, marginTop:10, background:'rgba(239,68,68,.1)', border:'.5px solid rgba(239,68,68,.25)', padding:'5px 12px', borderRadius:20 }}>
              <div style={{ width:6, height:6, borderRadius:'50%', background:'#ef4444', animation:'pulse 1.5s infinite' }} />
              <span style={{ fontSize:11, color:'#f87171' }}>Threat elevated</span>
            </div>
          </div>
          <ThreatMeter name="Network anomalies" level="high"   percentage={82} blocked_count={23} color="red" />
          <ThreatMeter name="Data integrity"    level="medium" percentage={55} blocked_count={7}  color="amber" />
          <ThreatMeter name="Auth attempts"     level="low"    percentage={28} blocked_count={2}  color="blue" />
        </div>

        {/* Field resources */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Field Resources</div>
            <Badge color="green">Available</Badge>
          </div>
          {[
            { icon:'🚁', name:'Helicopters',  loc:'Deployed: 8 · Standby: 4', count:12 },
            { icon:'🚑', name:'Ambulances',   loc:'Active: 24 · Idle: 11',    count:35 },
            { icon:'⛺', name:'Relief Camps', loc:'4 states · 12,400 capacity',count:22 },
            { icon:'💊', name:'Medical Kits', loc:'Warehouses: 6',             count:'8.4K' },
            { icon:'🔋', name:'Power Units',  loc:'Solar + Diesel hybrid',     count:190 },
          ].map(r => (
            <div key={r.name} className="resource-row">
              <div className="res-icon">{r.icon}</div>
              <div className="res-info"><div className="res-name">{r.name}</div><div className="res-loc">{r.loc}</div></div>
              <div className="res-count">{r.count}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Map */}
      <div className="section-title">Geospatial Incident Map</div>
      <div className="card" style={{ padding:0, overflow:'hidden', marginBottom:20 }}>
        <div className="map-placeholder">
          <div className="map-grid" />
          <div className="map-pin sev-critical" style={{ top:'55%', left:'72%' }} />
          <div className="map-label" style={{ top:'44%', left:'63%' }}>Tamil Nadu</div>
          <div className="map-pin sev-high"     style={{ top:'28%', left:'58%' }} />
          <div className="map-label" style={{ top:'17%', left:'49%' }}>Uttarakhand</div>
          <div className="map-pin sev-medium"   style={{ top:'42%', left:'65%' }} />
          <div className="map-label" style={{ top:'31%', left:'66%' }}>Odisha</div>
          <div className="map-pin sev-low"      style={{ top:'62%', left:'52%' }} />
          <div className="map-label" style={{ top:'68%', left:'43%' }}>Kerala</div>
          <div style={{ position:'absolute', bottom:10, left:14, display:'flex', gap:12 }}>
            {[['#ef4444','Critical'],['#f59e0b','High'],['#3b82f6','Medium'],['#22c55e','Resolved']].map(([c,l]) => (
              <span key={l} style={{ fontSize:10, color:'#64748b', display:'flex', alignItems:'center', gap:4 }}>
                <span style={{ width:7, height:7, borderRadius:'50%', background:c, display:'inline-block' }} />{l}
              </span>
            ))}
          </div>
          <div style={{ position:'absolute', top:10, right:14, fontSize:10, color:'#334155', background:'#0f1623', padding:'3px 8px', borderRadius:4 }}>India Region</div>
        </div>
      </div>
    </>
  );
}
