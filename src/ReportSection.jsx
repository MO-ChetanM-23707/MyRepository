import React from 'react';

export default function ReportSection({ candidates }) {
  const pendingHOD1 = candidates.filter(c => c.status === 'Pending with HOD1');
  const pendingHOD = candidates.filter(c => c.status === 'Pending with HOD');
  const accepted = candidates.filter(c => c.status === 'Accepted by HOD');
  const rejected = candidates.filter(c => c.status.includes('Rejected'));

  function downloadCSV(data, filename) {
    const csv = [
      'ID,Name,Email,Position,Status,VendorCode',
      ...data.map(c => `${c.id},${c.name},${c.email},${c.position},${c.status},${c.vendorCode || ''}`)
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div style={{ margin: '2rem' }}>
      <h2>Reports</h2>
      <div>
        <h4>Pending with HOD1 ({pendingHOD1.length}) <button onClick={() => downloadCSV(pendingHOD1, 'pending_hod1.csv')}>Download</button></h4>
        <h4>Pending with HOD ({pendingHOD.length}) <button onClick={() => downloadCSV(pendingHOD, 'pending_hod.csv')}>Download</button></h4>
        <h4>Accepted ({accepted.length}) <button onClick={() => downloadCSV(accepted, 'accepted.csv')}>Download</button></h4>
        <h4>Rejected ({rejected.length}) <button onClick={() => downloadCSV(rejected, 'rejected.csv')}>Download</button></h4>
      </div>
    </div>
  );
}
