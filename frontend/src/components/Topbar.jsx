import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';

const PAGE_META = {
  '/dashboard':   ['Command & Control Center',    'DisasterAid – NextGen Relief Platform'],
  '/incidents':   ['Incident Registry',           'Active disasters & alerts'],
  '/resources':   ['Resource Management',         'Assets, inventory & approvals'],
  '/security':    ['Security Operations',         'Threat detection & Zero Trust'],
  '/performance': ['Performance Dashboard',       'Optimization & sustainability metrics'],
  '/users':       ['User Management',             'Role-based access control'],
};

export default function Topbar({ onHamburger }) {
  const { pathname } = useLocation();
  const [search, setSearch] = useState('');
  const [title, sub] = PAGE_META[pathname] || ['DisasterAid', ''];

  return (
    <header className="topbar">
      <button className="topbar-hamburger" onClick={onHamburger} aria-label="Toggle menu">
        ☰
      </button>

      <div className="topbar-title">
        <h2>{title}</h2>
        {sub && <p>{sub}</p>}
      </div>

      <div className="search-bar">
        <span>🔍</span>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search resources…"
          aria-label="Search"
        />
      </div>

      <div className="status-chip">
        <div className="status-dot" />
        System Online
      </div>

      <div className="alert-btn" title="Notifications">
        🔔
        <div className="alert-dot" />
      </div>
    </header>
  );
}
