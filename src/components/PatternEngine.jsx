import { SIGNAL_WEIGHTS } from '../data/scamDatabase';

export default function PatternEngine({ analysisResult }) {
  const hasResult = analysisResult && analysisResult.signals;

  return (
    <div className="pattern-sidebar">
      {/* Signal Weights Visualization */}
      <div className="pattern-card glass-card">
        <h3>🔬 Scam Signal Analysis</h3>
        <div className="signal-bar-container">
          {Object.entries(SIGNAL_WEIGHTS).map(([key, signal]) => {
            const data = hasResult ? analysisResult.signals[key] : null;
            const strength = data ? data.strength * 100 : 0;
            const matchCount = data ? data.matches.length : 0;

            return (
              <div className="signal-row" key={key}>
                <div className="signal-label">
                  <span>{signal.label}</span>
                  <span>
                    {hasResult ? `${Math.round(strength)}%` : '—'} (w: {(signal.weight * 100).toFixed(0)}%)
                  </span>
                </div>
                <div className="signal-bar">
                  <div
                    className="signal-bar-fill"
                    style={{
                      width: `${strength}%`,
                      background: `linear-gradient(90deg, ${signal.color}, ${signal.color}aa)`,
                      boxShadow: strength > 0 ? `0 0 8px ${signal.color}40` : 'none',
                    }}
                  />
                </div>
                {matchCount > 0 && (
                  <div className="matched-keywords">
                    {data.matches.slice(0, 5).map((kw, i) => (
                      <span
                        key={i}
                        className="keyword-tag"
                        style={{
                          color: signal.color,
                          borderColor: `${signal.color}40`,
                          background: `${signal.color}10`,
                        }}
                      >
                        {kw}
                      </span>
                    ))}
                    {matchCount > 5 && (
                      <span className="keyword-tag" style={{ color: 'var(--text-muted)', borderColor: 'var(--glass-border)' }}>
                        +{matchCount - 5}
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Score Summary */}
      <div className="pattern-card glass-card">
        <h3>📊 Classification Summary</h3>
        {hasResult ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Total Weighted Score</span>
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '1.2rem',
                fontWeight: 700,
                color: analysisResult.verdict.color,
              }}>
                {(analysisResult.totalScore * 100).toFixed(1)}%
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Verdict</span>
              <span className={`verdict-badge ${analysisResult.verdict.label === 'SCAM' ? 'scam' : analysisResult.verdict.label === 'SUSPICIOUS' ? 'suspicious' : 'safe'}`}
                    style={{ fontSize: '0.72rem', padding: '3px 12px' }}>
                {analysisResult.verdict.emoji} {analysisResult.verdict.label}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Confidence</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--text-primary)' }}>
                {analysisResult.confidence}%
              </span>
            </div>
            {analysisResult.detectedCategory && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Category</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  {analysisResult.detectedCategory.icon} {analysisResult.detectedCategory.label}
                </span>
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Emergency</span>
              <span style={{ fontSize: '0.8rem', color: analysisResult.isEmergency ? 'var(--verdict-scam)' : 'var(--verdict-safe)' }}>
                {analysisResult.isEmergency ? '🚨 ACTIVE' : '✓ No'}
              </span>
            </div>
          </div>
        ) : (
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', textAlign: 'center', padding: '20px 0' }}>
            Submit a message to see the AI signal analysis breakdown
          </p>
        )}
      </div>

      {/* How It Works */}
      <div className="pattern-card glass-card">
        <h3>ℹ️ How Detection Works</h3>
        <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          <p style={{ marginBottom: '8px' }}>
            The engine scans your description for <strong style={{ color: 'var(--text-primary)' }}>4 fraud signal categories</strong> using
            pattern matching against documented Indian scam databases:
          </p>
          <ul style={{ paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <li><span style={{ color: 'var(--signal-authority)' }}>●</span> Authority impersonation (35% weight)</li>
            <li><span style={{ color: 'var(--signal-financial)' }}>●</span> Financial pressure (30% weight)</li>
            <li><span style={{ color: 'var(--signal-isolation)' }}>●</span> Isolation/secrecy (20% weight)</li>
            <li><span style={{ color: 'var(--signal-urgency)' }}>●</span> Urgency/fear language (15% weight)</li>
          </ul>
          <p style={{ marginTop: '8px' }}>
            Scores above <strong style={{ color: 'var(--verdict-scam)' }}>60%</strong> = SCAM,
            above <strong style={{ color: 'var(--verdict-suspicious)' }}>30%</strong> = SUSPICIOUS,
            below = SAFE
          </p>
        </div>
      </div>
    </div>
  );
}
