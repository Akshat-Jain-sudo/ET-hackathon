import { useState, useRef, useEffect } from 'react';
import { analyzeText, DEMO_SCENARIOS, TRANSLATIONS } from '../data/scamDatabase';

export default function Chatbot({ language, onAnalysisResult }) {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleAnalyze = async (text) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg = { type: 'user', text: text.trim(), id: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsAnalyzing(true);

    // Simulate AI processing delay for realism
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 700));

    // Run analysis
    const result = analyzeText(text);
    const botMsg = { type: 'bot', result, id: Date.now() + 1 };
    setMessages(prev => [...prev, botMsg]);
    setIsAnalyzing(false);

    // Notify parent (PatternEngine)
    if (onAnalysisResult) {
      onAnalysisResult(result);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAnalyze(inputText);
    }
  };

  const handleDemoClick = (scenario) => {
    handleAnalyze(scenario.text);
  };

  const getVerdictClass = (verdict) => {
    if (verdict.label === 'SCAM') return 'scam';
    if (verdict.label === 'SUSPICIOUS') return 'suspicious';
    return 'safe';
  };

  const formatAmount = (amount) => {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)} Cr`;
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)} L`;
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  return (
    <div className="chatbot-container glass-card">
      {/* Header */}
      <div className="chatbot-header">
        <h2>
          <span className="pulse-dot"></span>
          {language === 'hi' ? 'फ्रॉड शील्ड चैटबॉट' : 'Fraud Shield Chatbot'}
        </h2>
        <div className="lang-selector" aria-label="Language selector">
          {/* Language is controlled by parent, shown as indicator */}
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            {language === 'hi' ? 'हिंदी' : 'English'}
          </span>
        </div>
      </div>

      {/* Messages */}
      <div className="chat-messages" id="chat-messages">
        {messages.length === 0 && (
          <div className="welcome-message">
            <div className="shield-icon">🛡️</div>
            <h3>{t.welcome}</h3>
            <p>{t.welcome_sub}</p>
            <div className="demo-chips">
              {DEMO_SCENARIOS.map(scenario => (
                <button
                  key={scenario.id}
                  className="demo-chip"
                  onClick={() => handleDemoClick(scenario)}
                  id={`demo-chip-${scenario.id}`}
                >
                  {language === 'hi' ? scenario.labelHi : scenario.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map(msg => (
          msg.type === 'user' ? (
            <div key={msg.id} className="message-user">
              {msg.text}
            </div>
          ) : (
            <div key={msg.id} className="message-bot">
              <VerdictCard
                result={msg.result}
                language={language}
                t={t}
                getVerdictClass={getVerdictClass}
              />
            </div>
          )
        ))}

        {isAnalyzing && (
          <div className="message-bot">
            <div className="verdict-card" style={{ padding: 'var(--space-lg)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div className="typing-indicator">
                  <span></span><span></span><span></span>
                </div>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  {language === 'hi' ? 'विश्लेषण चल रहा है...' : 'Analyzing for fraud patterns...'}
                </span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="chat-input-area">
        <div className="chat-input-wrapper">
          <textarea
            ref={inputRef}
            className="chat-input"
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t.placeholder}
            rows={1}
            id="chat-input-field"
          />
          <button
            className="btn-send"
            onClick={() => handleAnalyze(inputText)}
            disabled={!inputText.trim() || isAnalyzing}
            id="btn-analyze"
            title={t.send}
          >
            ➤
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Verdict Card Sub-component ───────────────────────────────────────── */
function VerdictCard({ result, language, t, getVerdictClass }) {
  const verdictClass = getVerdictClass(result.verdict);

  return (
    <div className="verdict-card">
      {/* Emergency Banner */}
      {result.isEmergency && (
        <div className="emergency-banner">
          <h4>{t.emergency_title}</h4>
          <p>{t.emergency_body}</p>
          <div style={{ marginTop: '8px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <a href="tel:1930" className="btn-report primary" id="btn-call-1930">
              📞 {t.call_helpline} — 1930
            </a>
          </div>
        </div>
      )}

      {/* Verdict Header */}
      <div className="verdict-header">
        <span className={`verdict-badge ${verdictClass}`}>
          {result.verdict.emoji} {verdictClass === 'scam' ? t.verdict_scam : verdictClass === 'suspicious' ? t.verdict_suspicious : t.verdict_safe}
        </span>
        <div className="confidence-display">
          <span>{t.confidence}: {result.confidence}%</span>
          <div className="confidence-bar">
            <div
              className="confidence-bar-fill"
              style={{
                width: `${result.confidence}%`,
                background: result.verdict.color,
              }}
            />
          </div>
        </div>
      </div>

      <div className="verdict-body">
        {/* Category */}
        {result.detectedCategory && (
          <div className="verdict-category">
            <span>{result.detectedCategory.icon}</span>
            <span>{language === 'hi' ? t.category : result.detectedCategory.label}</span>
          </div>
        )}

        {/* Reason */}
        <p className="verdict-reason">{result.reasonSummary}</p>

        {/* Red Flags */}
        {result.redFlags.length > 0 && (
          <>
            <div className="verdict-section-title">🚩 {t.red_flags}</div>
            <ul className="red-flags-list">
              {result.redFlags.map((flag, i) => (
                <li key={i} className={`red-flag-item ${verdictClass === 'safe' ? 'safe' : ''}`}>
                  <span>{verdictClass === 'safe' ? '✓' : '⚠'}</span>
                  <span>{flag}</span>
                </li>
              ))}
            </ul>
          </>
        )}

        {/* Protective Actions */}
        <div className="verdict-section-title">🛡️ {t.protective_actions}</div>
        <ul className="actions-list">
          {result.actions.map((action, i) => (
            <li key={i} className="action-item">
              <span>→</span>
              <span>{action}</span>
            </li>
          ))}
        </ul>

        {/* Action Buttons */}
        <div className="verdict-actions">
          {verdictClass !== 'safe' ? (
            <>
              <a
                href="https://cybercrime.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-report primary"
                id="btn-report-ncrb"
              >
                📋 {t.report_ncrb}
              </a>
              <a
                href="tel:1930"
                className="btn-report secondary"
                id="btn-helpline"
              >
                📞 1930
              </a>
            </>
          ) : (
            <span className="btn-report safe-primary" style={{ cursor: 'default' }}>
              ✅ {language === 'hi' ? 'कोई तत्काल कार्रवाई आवश्यक नहीं' : 'No immediate action required'}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
