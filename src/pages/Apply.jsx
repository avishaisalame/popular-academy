import React from 'react';
import ApplicationForm from '../components/ApplicationForm';

export default function Apply() {
  return (
    <main className="page-top-spacer" style={{ background: 'var(--pure-black)' }}>
      <ApplicationForm extended />
    </main>
  );
}
