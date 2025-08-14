import React, { useState } from 'react';

const initialForm = {
  resourceType: 'New Hire',
  candidateId: '',
  vendorName: '',
  companyName: '',
  firstName: '',
  middleName: '',
  lastName: '',
  doi: '',
  lwd: '',
  business: '',
  profile: '',
  skillSet: '',
  l1: '',
  l2: '',
  hod1: '',
  hod: '',
  branch: '',
  costPerMonth: '',
  projectName: '',
  projectDetails: '',
  experienceYear: '',
  experienceMonth: '',
  contact: '',
  email: '',
  hrGeneralist: '',
  bhr: '',
  workMode: '',
  backup: 'No',
  attendanceType: '',
  shiftTitle: '',
  inTime: '',
  outTime: ''
};

const selectOptions = {
  vendorName: ['Vendor 1', 'Vendor 2'],
  companyName: ['Company A', 'Company B'],
  business: ['Business 1', 'Business 2'],
  profile: ['Profile 1', 'Profile 2'],
  skillSet: ['Skill 1', 'Skill 2'],
  l1: ['L1-1', 'L1-2'],
  l2: ['L2-1', 'L2-2'],
  hod1: ['HOD1-1', 'HOD1-2'],
  hod: ['HOD-1', 'HOD-2'],
  branch: ['Branch 1', 'Branch 2'],
  hrGeneralist: ['HR 1', 'HR 2'],
  bhr: ['BHR 1', 'BHR 2'],
  workMode: ['Onsite', 'Remote', 'Hybrid'],
  attendanceType: ['Full Time', 'Part Time'],
  shiftTitle: ['Morning', 'Evening', 'Night'],
  experienceYear: ['0', '1', '2', '3', '4', '5+'],
  experienceMonth: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11']
};


export default function CandidateRegistration({ onRegister }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [rows, setRows] = useState([]);

  function validate(f) {
    const err = {};
    // Required fields
    if (!f.vendorName) err.vendorName = 'Required';
    if (!f.companyName) err.companyName = 'Required';
    if (!f.firstName) err.firstName = 'Required';
    if (!f.lastName) err.lastName = 'Required';
    if (!f.l1) err.l1 = 'Required';
    if (!f.l2) err.l2 = 'Required';
    if (!f.hod1) err.hod1 = 'Required';
    if (!f.hod) err.hod = 'Required';
    if (!f.branch) err.branch = 'Required';
    if (!f.hrGeneralist) err.hrGeneralist = 'Required';
    if (!f.bhr) err.bhr = 'Required';
    if (!f.workMode) err.workMode = 'Required';
    if (!f.attendanceType) err.attendanceType = 'Required';
    if (!f.shiftTitle) err.shiftTitle = 'Required';
    // Email validation
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) err.email = 'Invalid email';
    // Contact validation
    if (f.contact && !/^\d{10}$/.test(f.contact)) err.contact = '10 digit number';
    // Cost per month
    if (f.costPerMonth && isNaN(Number(f.costPerMonth))) err.costPerMonth = 'Must be a number';
    return err;
  }

  function handleChange(e) {
    const { name, value, type } = e.target;
    setForm(f => ({ ...f, [name]: type === 'radio' ? value : value }));
    setErrors(errs => ({ ...errs, [name]: undefined }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const err = validate(form);
    setErrors(err);
    if (Object.keys(err).length === 0) {
      onRegister && onRegister(form);
      setRows(r => [...r, form]);
      setForm(initialForm);
    }
  }

  function handleClear() {
    setForm(initialForm);
    setErrors({});
  }

  // Helper for error display
  function errorMsg(name) {
    return errors[name] && <span style={{ color: 'red', fontSize: 12, display: 'block' }}>{errors[name]}</span>;
  }

  return (
    <>
      <form onSubmit={handleSubmit} style={{ background: '#fff', borderRadius: 8, padding: 24, boxShadow: '0 1px 6px #0001', maxWidth: 1200, margin: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div></div>
          <button type="button" style={{ background: '#fff', border: '1px solid #1a237e', color: '#1a237e', borderRadius: 4, padding: '4px 18px', fontWeight: 500, cursor: 'pointer' }}>Back</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16 }}>
          <div>
            <label>Resource Type<br /><input name="resourceType" value={form.resourceType} disabled style={{ width: '100%' }} /></label>
          </div>
          <div>
            <label>Candidate Id<br /><input name="candidateId" value={form.candidateId} onChange={handleChange} style={{ width: '100%' }} /></label>
            {errorMsg('candidateId')}
          </div>
          <div>
            <label>Vendor Name *<br />
              <select name="vendorName" value={form.vendorName} onChange={handleChange} required style={{ width: '100%' }}>
                <option value="">Select..</option>
                {selectOptions.vendorName.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </label>
            {errorMsg('vendorName')}
          </div>
          <div>
            <label>Company Name *<br />
              <select name="companyName" value={form.companyName} onChange={handleChange} required style={{ width: '100%' }}>
                <option value="">Select..</option>
                {selectOptions.companyName.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </label>
            {errorMsg('companyName')}
          </div>
          <div></div>
          <div>
            <label>First Name *<br /><input name="firstName" value={form.firstName} onChange={handleChange} required style={{ width: '100%' }} /></label>
            {errorMsg('firstName')}
          </div>
          <div>
            <label>Middle Name<br /><input name="middleName" value={form.middleName} onChange={handleChange} style={{ width: '100%' }} /></label>
            {errorMsg('middleName')}
          </div>
          <div>
            <label>Last Name *<br /><input name="lastName" value={form.lastName} onChange={handleChange} required style={{ width: '100%' }} /></label>
            {errorMsg('lastName')}
          </div>
          <div>
            <label>DOJ<br /><input name="doi" value={form.doi} onChange={handleChange} type="date" style={{ width: '100%' }} /></label>
            {errorMsg('doi')}
          </div>
          <div></div>
          <div>
            <label>LWD<br /><input name="lwd" value={form.lwd} onChange={handleChange} type="date" style={{ width: '100%' }} /></label>
            {errorMsg('lwd')}
          </div>
          <div>
            <label>Business<br />
              <select name="business" value={form.business} onChange={handleChange} style={{ width: '100%' }}>
                <option value="">Select..</option>
                {selectOptions.business.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </label>
            {errorMsg('business')}
          </div>
          <div>
            <label>Profile<br />
              <select name="profile" value={form.profile} onChange={handleChange} style={{ width: '100%' }}>
                <option value="">Select..</option>
                {selectOptions.profile.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </label>
            {errorMsg('profile')}
          </div>
          <div>
            <label>Skill Set<br />
              <select name="skillSet" value={form.skillSet} onChange={handleChange} style={{ width: '100%' }}>
                <option value="">Select..</option>
                {selectOptions.skillSet.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </label>
            {errorMsg('skillSet')}
          </div>
          <div></div>
          <div>
            <label>LM1 *<br />
              <select name="l1" value={form.l1} onChange={handleChange} required style={{ width: '100%' }}>
                <option value="">Select..</option>
                {selectOptions.l1.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </label>
            {errorMsg('l1')}
          </div>
          <div>
            <label>LM2 *<br />
              <select name="l2" value={form.l2} onChange={handleChange} required style={{ width: '100%' }}>
                <option value="">Select..</option>
                {selectOptions.l2.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </label>
            {errorMsg('l2')}
          </div>
          <div>
            <label>HOD1 *<br />
              <select name="hod1" value={form.hod1} onChange={handleChange} required style={{ width: '100%' }}>
                <option value="">Select..</option>
                {selectOptions.hod1.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </label>
            {errorMsg('hod1')}
          </div>
          <div>
            <label>HOD *<br />
              <select name="hod" value={form.hod} onChange={handleChange} required style={{ width: '100%' }}>
                <option value="">Select..</option>
                {selectOptions.hod.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </label>
            {errorMsg('hod')}
          </div>
          <div></div>
          <div>
            <label>Branch *<br />
              <select name="branch" value={form.branch} onChange={handleChange} required style={{ width: '100%' }}>
                <option value="">Select..</option>
                {selectOptions.branch.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </label>
            {errorMsg('branch')}
          </div>
          <div>
            <label>Cost Per Month<br /><input name="costPerMonth" value={form.costPerMonth} onChange={handleChange} type="number" style={{ width: '100%' }} /></label>
            {errorMsg('costPerMonth')}
          </div>
          <div>
            <label>Project Name<br /><input name="projectName" value={form.projectName} onChange={handleChange} style={{ width: '100%' }} /></label>
            {errorMsg('projectName')}
          </div>
          <div>
            <label>Project Details<br /><input name="projectDetails" value={form.projectDetails} onChange={handleChange} style={{ width: '100%' }} /></label>
            {errorMsg('projectDetails')}
          </div>
          <div></div>
          <div>
            <label>Experience Year<br />
              <select name="experienceYear" value={form.experienceYear} onChange={handleChange} style={{ width: '100%' }}>
                <option value="">Select..</option>
                {selectOptions.experienceYear.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </label>
            {errorMsg('experienceYear')}
          </div>
          <div>
            <label>Experience Month<br />
              <select name="experienceMonth" value={form.experienceMonth} onChange={handleChange} style={{ width: '100%' }}>
                <option value="">Select..</option>
                {selectOptions.experienceMonth.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </label>
            {errorMsg('experienceMonth')}
          </div>
          <div>
            <label>Contact<br /><input name="contact" value={form.contact} onChange={handleChange} style={{ width: '100%' }} /></label>
            {errorMsg('contact')}
          </div>
          <div>
            <label>Email Id<br /><input name="email" value={form.email} onChange={handleChange} type="email" style={{ width: '100%' }} /></label>
            {errorMsg('email')}
          </div>
          <div></div>
          <div>
            <label>HR Generalist *<br />
              <select name="hrGeneralist" value={form.hrGeneralist} onChange={handleChange} required style={{ width: '100%' }}>
                <option value="">Select..</option>
                {selectOptions.hrGeneralist.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </label>
            {errorMsg('hrGeneralist')}
          </div>
          <div>
            <label>BHR *<br />
              <select name="bhr" value={form.bhr} onChange={handleChange} required style={{ width: '100%' }}>
                <option value="">Select..</option>
                {selectOptions.bhr.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </label>
            {errorMsg('bhr')}
          </div>
          <div>
            <label>Work Mode *<br />
              <select name="workMode" value={form.workMode} onChange={handleChange} required style={{ width: '100%' }}>
                <option value="">Select..</option>
                {selectOptions.workMode.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </label>
            {errorMsg('workMode')}
          </div>
          <div>
            <label>Backup<br />
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <label><input type="radio" name="backup" value="Yes" checked={form.backup === 'Yes'} onChange={handleChange} /> Yes</label>
                <label><input type="radio" name="backup" value="No" checked={form.backup === 'No'} onChange={handleChange} /> No</label>
              </div>
            </label>
            {errorMsg('backup')}
          </div>
          <div></div>
          <div>
            <label>Attendance Type *<br />
              <select name="attendanceType" value={form.attendanceType} onChange={handleChange} required style={{ width: '100%' }}>
                <option value="">Select..</option>
                {selectOptions.attendanceType.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </label>
            {errorMsg('attendanceType')}
          </div>
          <div>
            <label>Shift Title *<br />
              <select name="shiftTitle" value={form.shiftTitle} onChange={handleChange} required style={{ width: '100%' }}>
                <option value="">Select..</option>
                {selectOptions.shiftTitle.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </label>
            {errorMsg('shiftTitle')}
          </div>
          <div>
            <label>InTime<br /><input name="inTime" value={form.inTime} onChange={handleChange} style={{ width: '100%' }} /></label>
            {errorMsg('inTime')}
          </div>
          <div>
            <label>OutTime<br /><input name="outTime" value={form.outTime} onChange={handleChange} style={{ width: '100%' }} /></label>
            {errorMsg('outTime')}
          </div>
          <div></div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 32 }}>
          <button type="submit" style={{ background: '#1a237e', color: '#fff', border: 'none', borderRadius: 4, padding: '8px 40px', fontWeight: 600, fontSize: 16, cursor: 'pointer' }}>Submit</button>
          <button type="button" onClick={handleClear} style={{ background: '#fff', color: '#1a237e', border: '1px solid #1a237e', borderRadius: 4, padding: '8px 40px', fontWeight: 600, fontSize: 16, cursor: 'pointer' }}>Clear</button>
        </div>
      </form>
      {/* Data Grid */}
      {rows.length > 0 && (
        <div style={{ maxWidth: 1200, margin: '32px auto 0', background: '#fff', borderRadius: 8, boxShadow: '0 1px 6px #0001', padding: 16 }}>
          <h3>Registered Candidates</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f8fafc' }}>
                  <th>Candidate Id</th>
                  <th>First Name</th>
                  <th>Last Name</th>
                  <th>Vendor Name</th>
                  <th>Company Name</th>
                  <th>Contact</th>
                  <th>Email</th>
                  <th>Branch</th>
                  <th>Work Mode</th>
                  <th>Attendance Type</th>
                  <th>Shift Title</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #eee' }}>
                    <td>{row.candidateId}</td>
                    <td>{row.firstName}</td>
                    <td>{row.lastName}</td>
                    <td>{row.vendorName}</td>
                    <td>{row.companyName}</td>
                    <td>{row.contact}</td>
                    <td>{row.email}</td>
                    <td>{row.branch}</td>
                    <td>{row.workMode}</td>
                    <td>{row.attendanceType}</td>
                    <td>{row.shiftTitle}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}
