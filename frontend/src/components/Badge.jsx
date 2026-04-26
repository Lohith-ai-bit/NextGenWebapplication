import React from 'react';

const MAP = {
  blue:   'badge-blue',
  green:  'badge-green',
  amber:  'badge-amber',
  red:    'badge-red',
  purple: 'badge-purple',
};

export default function Badge({ children, color = 'blue' }) {
  return <span className={`card-badge ${MAP[color] || 'badge-blue'}`}>{children}</span>;
}
