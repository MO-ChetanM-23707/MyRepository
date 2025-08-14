import React from 'react';

const dashboardData = [
  { name: 'Hemanshu Pramod Siria', vendor: 65 },
  { name: 'Raghava Bellur Shivalingegowda', vendor: 6 },
  { name: 'Rahul Wootla', vendor: 12 },
  { name: 'Sehul Vyomesh Shah', vendor: 67 },
  { name: 'Subhash Earath', vendor: 15 },
  { name: 'Tahir Shah', vendor: 4 },
  { name: 'Vipul Nirwani', vendor: 10 },
];

const total = dashboardData.reduce((sum, row) => sum + row.vendor, 0);

export default function DashboardTable() {
  return (
    <div style={{ width: '100%', overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', borderRadius: 8 }}>
        <thead>
          <tr>
            <th colSpan={2} style={{ textAlign: 'center', fontSize: 20, fontWeight: 600, padding: '1rem 0', borderBottom: '1px solid #eee' }}>HOD 1</th>
            <th style={{ textAlign: 'center', fontSize: 20, fontWeight: 600, padding: '1rem 0', borderBottom: '1px solid #eee' }}>VENDOR</th>
            <th style={{ width: 40, textAlign: 'right', borderBottom: '1px solid #eee' }}>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer' }} title="Download Excel">
                <span role="img" aria-label="excel">📄</span>
              </button>
            </th>
          </tr>
        </thead>
        <tbody>
          {dashboardData.map((row, idx) => (
            <tr key={row.name} style={{ borderBottom: '1px solid #f0f0f0' }}>
              <td colSpan={2} style={{ textAlign: 'left', padding: '0.8rem 1rem', fontSize: 16 }}>{row.name}</td>
              <td style={{ textAlign: 'center', fontSize: 16 }}>{row.vendor}</td>
              <td></td>
            </tr>
          ))}
          <tr style={{ borderTop: '2px solid #eee', fontWeight: 600 }}>
            <td colSpan={2} style={{ textAlign: 'left', padding: '0.8rem 1rem', fontSize: 16 }}>Total</td>
            <td style={{ textAlign: 'center', fontSize: 16 }}>{total}</td>
            <td></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
