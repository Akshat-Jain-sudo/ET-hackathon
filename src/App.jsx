import { useState } from 'react';
import CitizenPortal from './components/CitizenPortal';
import PolicePortal from './components/PolicePortal';

function App() {
  const [activeTab, setActiveTab] = useState('citizen');

  return (
    <>
      <div className="app-background" />

      {/* Header */}
      <header className="app-header">
        <div className="app-logo">
          <div className="app-logo-icon">🛡️</div>
          <div className="app-logo-text">
            <h1>Citizen Fraud Shield</h1>
            <span>AI-Powered Digital Public Safety Platform</span>
          </div>
        </div>

        <nav className="nav-tabs" aria-label="Main navigation">
          <button
            className={`nav-tab ${activeTab === 'citizen' ? 'active' : ''}`}
            onClick={() => setActiveTab('citizen')}
            id="tab-citizen"
          >
            🛡️ Citizen Portal
          </button>
          <button
            className={`nav-tab ${activeTab === 'police' ? 'active' : ''}`}
            onClick={() => setActiveTab('police')}
            id="tab-police"
          >
            🏛️ Police Command Centre
          </button>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{
            fontSize: '0.72rem',
            color: 'var(--text-muted)',
            padding: '4px 10px',
            borderRadius: 'var(--radius-full)',
            background: 'var(--bg-glass)',
            border: '1px solid var(--glass-border)',
          }}>
            ET AI Hackathon 2026
          </span>
          <a
            href="https://cybercrime.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: '0.72rem',
              color: 'var(--verdict-scam)',
              padding: '4px 10px',
              borderRadius: 'var(--radius-full)',
              background: 'var(--verdict-scam-bg)',
              border: '1px solid rgba(239, 68, 68, 0.2)',
              textDecoration: 'none',
              fontWeight: 600,
            }}
          >
            🚨 Report Cybercrime
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        {activeTab === 'citizen' ? <CitizenPortal /> : <PolicePortal />}
      </main>
    </>
  );
}

export default App;
