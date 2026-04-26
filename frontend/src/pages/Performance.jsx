import React from 'react';
import KpiCard from '../components/KpiCard';
import Badge   from '../components/Badge';

const PERF = [
  { label:'API Response',  now:'84ms',  was:'220ms',  pctNow:38, pctWas:100, colorNow:'#22c55e', colorWas:'#ef4444' },
  { label:'DB Queries',    now:'12ms',  was:'60ms',   pctNow:20, pctWas:100, colorNow:'#22c55e', colorWas:'#ef4444' },
  { label:'Page Load',     now:'0.9s',  was:'3.1s',   pctNow:30, pctWas:83,  colorNow:'#3b82f6', colorWas:'#f59e0b' },
  { label:'Bundle Size',   now:'142KB', was:'890KB',  pctNow:16, pctWas:100, colorNow:'#8b5cf6', colorWas:'#ef4444' },
];

const SUSTAIN = [
  { color:'#22c55e', title:'PWA Support Enabled',              desc:'Offline-first · 85% reduction in repeat data fetches' },
  { color:'#3b82f6', title:'Lazy Loading + Code Splitting',    desc:'Initial bundle: 142KB (was 890KB) · 84% smaller' },
  { color:'#8b5cf6', title:'AWS Auto-Scaling',                 desc:'Scales to 0 in idle · 40% cost reduction' },
  { color:'#f59e0b', title:'Redis Caching Layer',              desc:'Cache hit rate: 91% · 70% fewer DB calls' },
  { color:'#22c55e', title:'Green Hosting (AWS ap-south-1)',   desc:'Solar-backed data centre · 0.02g CO₂ per request' },
];

export default function Performance() {
  return (
    <>
      <div className="section-title">Performance Optimization</div>
      <div className="kpi-grid">
        <KpiCard label="Avg Response Time" value="84ms"   sub="↓ 62% faster (before: 220ms)" subType="up"      color="green" />
        <KpiCard label="Lighthouse Score"  value="97"     sub="↑ was 61 before PWA"          subType="up"      color="blue"  />
        <KpiCard label="DB Query Time"     value="12ms"   sub="↓ 80% via indexing"            subType="up"      color="amber" />
        <KpiCard label="Carbon Efficiency" value="A+"     sub="Green hosting · 0.02g CO₂/req" subType="neutral" color="green" />
      </div>

      <div className="grid-eq">
        {/* Before vs After */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Before vs After Optimization</div>
            <Badge color="green">Improvement</Badge>
          </div>
          {PERF.map(p => (
            <React.Fragment key={p.label}>
              <div className="perf-row">
                <div className="perf-name">{p.label}</div>
                <div className="perf-bar-wrap">
                  <div className="perf-bar-fill" style={{ width:`${p.pctNow}%`, background:`linear-gradient(90deg,${p.colorNow},${p.colorNow}cc)` }} />
                </div>
                <div className="perf-val" style={{ color: p.colorNow }}>{p.now}</div>
              </div>
              <div className="perf-row">
                <div className="perf-name" style={{ color:'#475569', fontSize:11 }}>↑ Was</div>
                <div className="perf-bar-wrap">
                  <div className="perf-bar-fill" style={{ width:`${p.pctWas}%`, background:`linear-gradient(90deg,${p.colorWas},${p.colorWas}cc)` }} />
                </div>
                <div className="perf-val" style={{ color: p.colorWas }}>{p.was}</div>
              </div>
            </React.Fragment>
          ))}
        </div>

        {/* Sustainability */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Sustainability Metrics</div>
            <Badge color="green">Eco Mode</Badge>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
            {SUSTAIN.map(s => (
              <div key={s.title} style={{ padding:10, background:'#0f1623', borderRadius:8, borderLeft:`3px solid ${s.color}` }}>
                <div style={{ fontSize:11, color: s.color }}>{s.title}</div>
                <div style={{ fontSize:10, color:'#475569', marginTop:2 }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
