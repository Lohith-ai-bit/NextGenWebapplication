import React from 'react';
import Badge from './Badge';

const SEV = { critical:'red', high:'amber', medium:'blue', low:'green' };
const SEV_LABEL = { critical:'Critical', high:'High', medium:'Medium', low:'Resolved' };

export default function IncidentRow({ incident, showBadge = false }) {
  const { title, zone, severity, displaced, responders, timeAgo } = incident;
  const meta = [zone, displaced > 0 && `${displaced.toLocaleString()} displaced`, responders > 0 && `Responders: ${responders}`]
    .filter(Boolean).join(' · ');

  return (
    <div className="incident-row">
      <div className={`severity-dot sev-${severity}`} />
      <div className="inc-info">
        <div className="inc-title">{title}</div>
        <div className="inc-meta">{meta}</div>
      </div>
      {showBadge && <Badge color={SEV[severity]}>{SEV_LABEL[severity]}</Badge>}
      <div className="inc-time">{timeAgo}</div>
    </div>
  );
}
