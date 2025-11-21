import React from "react";
export default function OldUI({ onAction }) {
  return (
    <div>
      <h3 style={{ color: '#333' }}>Motor Insurance — Classic</h3>
      <p>Simple plan with standard coverage.</p>
      <button onClick={() => onAction('purchase')} style={{ padding: '8px 12px' }}>Continue</button>
    </div>
  );
}
