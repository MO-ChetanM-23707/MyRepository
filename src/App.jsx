
import React, { useState } from 'react';
import './App.css';
import RoleSelector from './RoleSelector';
import CandidateRegistration from './CandidateRegistration';
import CandidateLog from './CandidateLog';
import DashboardTable from './DashboardTable';
import ReportSection from './ReportSection';

function generateId(prefix = 'C') {
  return prefix + Math.floor(1000 + Math.random() * 9000);
}

function generateVendorCode() {
  return 'VR' + Math.floor(100 + Math.random() * 900);
}


function App() {
  const [role, setRole] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [activeTab, setActiveTab] = useState('Dashboard');

  function handleRegister(form) {
    const id = generateId();
    setCandidates([
      ...candidates,
      { ...form, id, status: 'Pending with HOD1', vendorCode: '' }
    ]);
  }

  function handleAction(id, action) {
    setCandidates(candidates => candidates.map(c => {
      if (c.id !== id) return c;
      if (action === 'Accepted by HOD1') {
        return { ...c, status: 'Pending with HOD' };
      }
      if (action === 'Rejected by HOD1') {
        return { ...c, status: 'Rejected by HOD1' };
      }
      if (action === 'Accepted by HOD') {
        return { ...c, status: 'Accepted by HOD', vendorCode: generateVendorCode() };
      }
      if (action === 'Rejected by HOD') {
        return { ...c, status: 'Rejected by HOD' };
      }
      return c;
    }));
  }

  // Header and nav bar styles
  const headerStyle = {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    background: '#fff', borderBottom: '1px solid #e0e0e0', padding: '0.5rem 2rem',
    height: 70
  };
  const logoStyle = { height: 48 };
  const navStyle = {
    display: 'flex', gap: 32, borderBottom: '1px solid #e0e0e0',
    background: '#f8fafc', paddingLeft: 32, fontSize: 16
  };
  const navItemStyle = isActive => ({
    padding: '1rem 0', borderBottom: isActive ? '3px solid #1a237e' : 'none', color: isActive ? '#1a237e' : '#222', cursor: 'pointer', fontWeight: isActive ? 600 : 400
  });
  const cardStyle = {
    background: '#fff', borderRadius: 8, boxShadow: '0 1px 6px #0001', margin: '2rem', padding: '2rem', maxWidth: 1100, marginLeft: 'auto', marginRight: 'auto'
  };

  const navTabs = [
    'Dashboard',
    'Resource List',
    'Create Resource',
    'Reports',
    'Log Status',
    'Transfer',
    'Transfer Log',
    'Add Vendor',
    'Vendor Attendance'
  ];

  if (!role) {
    return <RoleSelector onSelect={setRole} />;
  }

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh' }}>
      {/* Header */}
      <div style={headerStyle}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <img src="https://www.motilaloswal.com/images/Logo.png" alt="Logo" style={logoStyle} />
          <span style={{ fontWeight: 600, fontSize: 18, color: '#1a237e', marginLeft: 8 }}>Financial Services</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 16, color: '#222' }}>Chetan Mestry</span>
          <span style={{ fontSize: 22, color: '#888' }}> <svg width="24" height="24" fill="currentColor"><circle cx="12" cy="12" r="10" fill="#e0e0e0" /><text x="12" y="17" textAnchor="middle" fontSize="12" fill="#888">👤</text></svg></span>
          <button onClick={() => setRole(null)} style={{ background: 'none', border: 'none', color: '#1a237e', fontSize: 18, cursor: 'pointer' }} title="Logout">⇦</button>
        </div>
      </div>
      {/* Nav Bar */}
      <div style={navStyle}>
        {navTabs.map(tab => (
          <div key={tab} style={navItemStyle(activeTab === tab)} onClick={() => setActiveTab(tab)}>{tab}</div>
        ))}
      </div>
      {/* Main Card */}
      <div style={cardStyle}>
        {/* Only show candidate registration on Create Resource for HR */}
        {activeTab === 'Create Resource' && role === 'HR' && <CandidateRegistration onRegister={handleRegister} />}
  {/* Dashboard: show custom dashboard table */}
  {activeTab === 'Dashboard' && <DashboardTable />}
        {/* Reports tab */}
        {activeTab === 'Reports' && <ReportSection candidates={candidates} />}
        {/* Placeholder for other tabs */}
        {['Resource List','Log Status','Transfer','Transfer Log','Add Vendor','Vendor Attendance'].includes(activeTab) && (
          <div style={{ textAlign: 'center', color: '#888', fontSize: 20, padding: '2rem' }}>
            Coming soon: {activeTab}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
