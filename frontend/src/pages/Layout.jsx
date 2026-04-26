import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';

export default function Layout() {
  const [collapsed,   setCollapsed]   = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);

  return (
    <div className="app">
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onOverlayClick={() => setMobileOpen(false)}
      />
      <div className="main">
        <Topbar onHamburger={() => {
          // On mobile toggle drawer; on desktop toggle collapse
          if (window.innerWidth <= 640) setMobileOpen(o => !o);
          else setCollapsed(c => !c);
        }} />
        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
