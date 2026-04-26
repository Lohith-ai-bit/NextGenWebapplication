import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NAV = [
  { to:'/dashboard',   icon:'⬛', label:'Dashboard' },
  { to:'/incidents',   icon:'⚠',  label:'Incidents',        badge:3, section:'Overview' },
  { to:'/resources',   icon:'🔲',  label:'Resources' },
  { to:'/security',    icon:'🔒',  label:'Threat Detection', section:'Security' },
  { to:'/performance', icon:'📊',  label:'Performance' },
  { to:'/users',       icon:'👥',  label:'User Management',  section:'Admin' },
];

export default function Sidebar({ collapsed, onToggle, mobileOpen, onOverlayClick }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  const initials = user?.name?.split(' ').map(w => w[0]).join('').slice(0,2) || 'U';
  const roleBadge = { admin:'Admin', manager:'Manager', responder:'Responder', viewer:'Viewer' };

  let lastSection = '';

  return (
    <>
      <div className={`sidebar-overlay ${mobileOpen ? 'visible' : ''}`} onClick={onOverlayClick} />
      <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-logo">
          <div className="logo-icon">🛡</div>
          <div className="logo-text">
            <h3>DisasterAid</h3>
            <p>NextGen System v2.4</p>
          </div>
        </div>

        <nav className="nav-section">
          {NAV.map(item => {
            const showSection = item.section && item.section !== lastSection;
            if (item.section) lastSection = item.section;
            return (
              <React.Fragment key={item.to}>
                {showSection && <div className="nav-label">{item.section}</div>}
                <NavLink
                  to={item.to}
                  className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-text">{item.label}</span>
                  {item.badge && <span className="nav-badge">{item.badge}</span>}
                </NavLink>
              </React.Fragment>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="user-pill" onClick={handleLogout} title="Click to logout">
            <div className="avatar">{initials}</div>
            <div className="user-info">
              <div className="user-name">{user?.name}</div>
              <div className="user-role">{roleBadge[user?.role] || 'User'}</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
