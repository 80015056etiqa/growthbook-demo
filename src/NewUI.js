import React from "react";
export default function NewUI({ onAction }) {
  return (
    <div>
      <h3 style={{ color: '#0057ff' }}>Motor Insurance — Premium</h3>
      <p>Premium plan with added benefits and priority support.</p>
      <button onClick={() => onAction('purchase')} style={{ padding: '10px 14px', background: '#0057ff', color: 'white' }}>
        Get Started
      </button>
    </div>
  );
}
