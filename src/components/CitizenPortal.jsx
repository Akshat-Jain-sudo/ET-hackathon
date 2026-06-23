import { useState } from 'react';
import Chatbot from './Chatbot';
import PatternEngine from './PatternEngine';

export default function CitizenPortal() {
  const [language, setLanguage] = useState('en');
  const [analysisResult, setAnalysisResult] = useState(null);

  return (
    <div className="citizen-portal">
      {/* Main Chat Area */}
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        {/* Language Toggle */}
        <div style={{ marginBottom: 'var(--space-md)', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div className="lang-selector">
            <button
              className={`lang-btn ${language === 'en' ? 'active' : ''}`}
              onClick={() => setLanguage('en')}
              id="lang-en"
            >
              🇬🇧 English
            </button>
            <button
              className={`lang-btn ${language === 'hi' ? 'active' : ''}`}
              onClick={() => setLanguage('hi')}
              id="lang-hi"
            >
              🇮🇳 हिंदी
            </button>
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            {language === 'hi' ? 'भाषा चुनें' : 'Select language'}
          </span>
        </div>

        <Chatbot
          language={language}
          onAnalysisResult={setAnalysisResult}
        />
      </div>

      {/* Pattern Engine Sidebar */}
      <PatternEngine analysisResult={analysisResult} />
    </div>
  );
}
