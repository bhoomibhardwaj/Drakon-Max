import React from 'react';
import Icon from './Icons.jsx';
export default function Toast({ msg }) {
  return <div className={`toast ${msg ? 'show' : ''}`} role="status"><Icon name="sparkle" size={15} />{msg}</div>;
}
