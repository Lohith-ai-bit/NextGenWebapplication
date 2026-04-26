const bcrypt = require('bcryptjs');
const { db } = require('./database');

function ago(mins) {
  return new Date(Date.now() - mins * 60 * 1000).toISOString();
}

function seedDB() {
  if (db.isSeeded()) return;
  console.log('🌱 Seeding demo data…');

  const h = (p) => bcrypt.hashSync(p, 10);
  [
    { name:'Arjun Ravi',    email:'admin@disasteraid.in',   password_hash:h('admin123'),   role:'admin',     status:'active',   last_active:'Just now' },
    { name:'Priya Mehta',   email:'manager@disasteraid.in', password_hash:h('manager123'), role:'manager',   status:'active',   last_active:'4m ago' },
    { name:'Kiran Das',     email:'kiran@gov.in',           password_hash:h('resp123'),    role:'responder', status:'active',   last_active:'12m ago' },
    { name:'Sunita Sharma', email:'sunita@relief.org',      password_hash:h('sunita123'),  role:'responder', status:'pending',  last_active:'2h ago' },
    { name:'Raj Patel',     email:'raj@disasteraid.in',     password_hash:h('raj123'),     role:'viewer',    status:'active',   last_active:'1d ago' },
    { name:'Anita Nair',    email:'anita@ngo.in',           password_hash:h('anita123'),   role:'viewer',    status:'inactive', last_active:'7d ago' },
  ].forEach(u => db.insert('users', u));

  [
    { title:'Coastal Flood – Tamil Nadu',      zone:'Zone A', severity:'critical', status:'active',   location:'Tamil Nadu',       responders:84,  displaced:2400, description:'Severe coastal flooding',         created_at:ago(2) },
    { title:'Dam Overflow – Andhra Pradesh',   zone:'Zone B', severity:'critical', status:'active',   location:'Andhra Pradesh',   responders:60,  displaced:1800, description:'Dam overflow, evacuation started', created_at:ago(11) },
    { title:'Landslide – Himachal Pradesh',    zone:'Zone A', severity:'critical', status:'active',   location:'Himachal Pradesh', responders:40,  displaced:0,    description:'Road blocked, 6 casualties',      created_at:ago(33) },
    { title:'Wildfire Alert – Uttarakhand',    zone:'Zone C', severity:'high',     status:'active',   location:'Uttarakhand',      responders:120, displaced:0,    description:'400ha burned, high winds',        created_at:ago(18) },
    { title:'Storm Surge – West Bengal',       zone:'Zone B', severity:'high',     status:'active',   location:'West Bengal',      responders:90,  displaced:1200, description:'Cyclone Asha approaching',        created_at:ago(45) },
    { title:'Cyclone Watch – Odisha',          zone:'Zone B', severity:'medium',   status:'active',   location:'Odisha',           responders:55,  displaced:0,    description:'Category 2, monitoring',          created_at:ago(60) },
    { title:'Relief Op Complete – Kerala',     zone:'Zone D', severity:'low',      status:'resolved', location:'Kerala',           responders:30,  displaced:0,    description:'1,200 rehabilitated',             created_at:ago(180) },
    { title:'Earthquake Aftershock – Gujarat', zone:'Zone C', severity:'medium',   status:'active',   location:'Gujarat',          responders:45,  displaced:320,  description:'Magnitude 4.2 aftershock',        created_at:ago(90) },
    { title:'Flash Flood – Assam',             zone:'Zone A', severity:'high',     status:'active',   location:'Assam',            responders:70,  displaced:950,  description:'Flash flooding in low-lying areas', created_at:ago(25) },
  ].forEach(i => db.insert('incidents', i));

  [
    { name:'Helicopters',  icon:'🚁', category:'aerial',   deployed:8,     standby:4,     maintenance:2, total:12,    unit:'units' },
    { name:'Ambulances',   icon:'🚑', category:'medical',  deployed:24,    standby:11,    maintenance:0, total:35,    unit:'units' },
    { name:'Rescue Boats', icon:'🚢', category:'water',    deployed:18,    standby:6,     maintenance:0, total:24,    unit:'units' },
    { name:'Relief Camps', icon:'⛺', category:'shelter',  deployed:22,    standby:0,     maintenance:0, total:22,    unit:'camps' },
    { name:'Medical Kits', icon:'💊', category:'medical',  deployed:4200,  standby:4200,  maintenance:0, total:8400,  unit:'units' },
    { name:'Food Packets', icon:'🍱', category:'food',     deployed:42610, standby:19390, maintenance:0, total:62000, unit:'packets' },
    { name:'Power Units',  icon:'🔋', category:'energy',   deployed:190,   standby:0,     maintenance:0, total:190,   unit:'units' },
  ].forEach(r => db.insert('resources', r));

  [
    { item:'500 food packets – TN Zone A', requester:'Kiran Das',     zone:'TN Zone A', priority:'urgent', status:'pending', requested_at:ago(20) },
    { item:'2 helicopters – HP Landslide', requester:'Sunita Sharma', zone:'HP Zone A', priority:'review', status:'pending', requested_at:ago(60) },
    { item:'Medical kits x200 – WB Storm', requester:'Raj Patel',     zone:'WB Zone B', priority:'normal', status:'pending', requested_at:ago(120) },
  ].forEach(a => db.insert('approvals', a));

  [
    { name:'Network anomalies',      level:'high',   blocked_count:23, percentage:82, color:'red' },
    { name:'SQL Injection Attempts', level:'high',   blocked_count:12, percentage:70, color:'red' },
    { name:'Data integrity',         level:'medium', blocked_count:7,  percentage:55, color:'amber' },
    { name:'Brute Force Attempts',   level:'medium', blocked_count:4,  percentage:40, color:'amber' },
    { name:'Auth attempts',          level:'low',    blocked_count:2,  percentage:28, color:'blue' },
    { name:'Data Exfiltration Risk', level:'low',    blocked_count:0,  percentage:22, color:'blue' },
    { name:'API Abuse Detection',    level:'low',    blocked_count:0,  percentage:15, color:'green' },
    { name:'DDoS Shield',            level:'low',    blocked_count:0,  percentage:8,  color:'green' },
  ].forEach(t => db.insert('threats', t));

  db.setSeeded();
  console.log('✅ Demo data seeded');
}

module.exports = { seedDB };
