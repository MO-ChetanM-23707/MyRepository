import React from 'react';

export default function CandidateLog({ candidates, role, onAction }) {
  return (
    <div style={{ margin: '2rem' }}>
      <h2>Candidate Logs</h2>
      <table border="1" cellPadding="8" style={{ width: '100%', maxWidth: 800 }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Position</th>
            <th>Status</th>
            <th>Vendor Code</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {candidates.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.position}</td>
              <td>{c.status}</td>
              <td>{c.vendorCode || '-'}</td>
              <td>
                {role === 'HOD1' && c.status === 'Pending with HOD1' && (
                  <>
                    <button onClick={() => onAction(c.id, 'Accepted by HOD1')}>Accept</button>
                    <button onClick={() => onAction(c.id, 'Rejected by HOD1')}>Reject</button>
                  </>
                )}
                {role === 'HOD' && c.status === 'Pending with HOD' && (
                  <>
                    <button onClick={() => onAction(c.id, 'Accepted by HOD')}>Accept</button>
                    <button onClick={() => onAction(c.id, 'Rejected by HOD')}>Reject</button>
                  </>
                )}
                {role === 'HR' && c.status === 'Registered' && (
                  <span>Waiting for HOD1</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
