import React, { useState } from 'react';

const roles = ['HR', 'HOD1', 'HOD'];

export default function RoleSelector({ onSelect }) {
  const [role, setRole] = useState('HR');

  return (
    <div style={{ margin: '2rem' }}>
      <label htmlFor="role">Select Role: </label>
      <select id="role" value={role} onChange={e => setRole(e.target.value)}>
        {roles.map(r => (
          <option key={r} value={r}>{r}</option>
        ))}
      </select>
      <button onClick={() => onSelect(role)} style={{ marginLeft: '1rem' }}>Login</button>
    </div>
  );
}
