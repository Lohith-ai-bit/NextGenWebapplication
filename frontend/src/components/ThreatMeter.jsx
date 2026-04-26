import React from 'react';

const COLOR_MAP = { red:'tf-red', amber:'tf-amber', blue:'tf-blue', green:'tf-green' };
const TEXT_COLOR = { red:'var(--red-l)', amber:'var(--amber-l)', blue:'var(--blue-l)', green:'var(--green-l)' };
const LEVEL_LABEL = { high:'High', medium:'Medium', low:'Low' };

export default function ThreatMeter({ name, level, percentage, blocked_count, color }) {
  const cls = COLOR_MAP[color] || 'tf-blue';
  const textColor = TEXT_COLOR[color] || 'var(--text-3)';
  const label = blocked_count > 0 ? `${LEVEL_LABEL[level]} — ${blocked_count} blocked` : LEVEL_LABEL[level];

  return (
    <div className="threat-meter">
      <div className="threat-label">
        <span>{name}</span>
        <span style={{ color: textColor }}>{label}</span>
      </div>
      <div className="threat-bar">
        <div className={`threat-fill ${cls}`} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
