import { useState } from 'react';
import ChatInterface from './components/ChatInterface';
import ImplementationPlanView from './components/ImplementationPlanView';
import { employees, hrReps, adminData } from './data/mockData';

function App() {
  const [activeTab, setActiveTab] = useState('chat');
  const [currentUser, setCurrentUser] = useState({ type: 'employee', data: employees[0] });

  const handleRoleChange = (e) => {
    const val = e.target.value;
    if (val === 'admin') {
      setCurrentUser({ type: 'admin', data: adminData });
    } else if (val.startsWith('emp-')) {
      const idx = parseInt(val.split('-')[1]);
      setCurrentUser({ type: 'employee', data: employees[idx] });
    } else if (val.startsWith('hr-')) {
      const idx = parseInt(val.split('-')[1]);
      setCurrentUser({ type: 'hr', data: hrReps[idx] });
    }
  };

  return (
    <div className="app-container">
      <header>
        <h1>AI Payroll Support Agent</h1>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="glass-panel" style={{ padding: '0.25rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderRadius: '12px' }}>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Logged in as:</span>
            <select 
              onChange={handleRoleChange}
              style={{ background: 'transparent', color: 'white', border: 'none', outline: 'none', cursor: 'pointer', fontWeight: '500' }}
            >
              <optgroup label="Employees" style={{ color: 'black' }}>
                {employees.map((emp, idx) => (
                  <option key={emp.id} value={`emp-${idx}`} style={{ color: 'black' }}>{emp.name} ({emp.department})</option>
                ))}
              </optgroup>
              <optgroup label="HR Representatives" style={{ color: 'black' }}>
                {hrReps.map((hr, idx) => (
                  <option key={hr.id} value={`hr-${idx}`} style={{ color: 'black' }}>{hr.name} ({hr.title})</option>
                ))}
              </optgroup>
              <optgroup label="Administrators" style={{ color: 'black' }}>
                <option value="admin" style={{ color: 'black' }}>System Admin</option>
              </optgroup>
            </select>
          </div>

          <div className="tabs glass-panel" style={{ padding: '0.25rem', display: 'flex', gap: '0.25rem', borderRadius: '12px' }}>
            <button 
              className={`tab-btn ${activeTab === 'chat' ? 'active' : ''}`}
              onClick={() => setActiveTab('chat')}
            >
              Agent Chat
            </button>
            <button 
              className={`tab-btn ${activeTab === 'plan' ? 'active' : ''}`}
              onClick={() => setActiveTab('plan')}
            >
              Implementation Plan
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">
        {activeTab === 'chat' ? <ChatInterface currentUser={currentUser} /> : <ImplementationPlanView />}
      </main>
    </div>
  );
}

export default App;
