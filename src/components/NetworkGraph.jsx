import { useState, useEffect, useRef, useCallback } from 'react';
import { GRAPH_NODES, GRAPH_EDGES, NODE_STYLES, FRAUD_RINGS } from '../data/mockGraphMapData';

export default function NetworkGraph() {
  const [selectedRing, setSelectedRing] = useState('ring-001');
  const [selectedNode, setSelectedNode] = useState(null);
  const [nodePositions, setNodePositions] = useState({});
  const svgRef = useRef(null);
  const animFrameRef = useRef(null);

  // Filter nodes and edges by selected ring
  const ringNodes = GRAPH_NODES.filter(n => n.ring === selectedRing);
  const ringEdges = GRAPH_EDGES.filter(e => {
    const fromNode = GRAPH_NODES.find(n => n.id === e.from);
    const toNode = GRAPH_NODES.find(n => n.id === e.to);
    return fromNode?.ring === selectedRing && toNode?.ring === selectedRing;
  });
  const ringInfo = FRAUD_RINGS.find(r => r.id === selectedRing);

  // Force-directed layout simulation
  useEffect(() => {
    if (!svgRef.current || ringNodes.length === 0) return;

    const width = svgRef.current.clientWidth || 500;
    const height = svgRef.current.clientHeight || 400;
    const centerX = width / 2;
    const centerY = height / 2;

    // Initialize positions in a circle
    const positions = {};
    ringNodes.forEach((node, i) => {
      const angle = (2 * Math.PI * i) / ringNodes.length;
      const radius = Math.min(width, height) * 0.32;
      positions[node.id] = {
        x: centerX + radius * Math.cos(angle) + (Math.random() - 0.5) * 40,
        y: centerY + radius * Math.sin(angle) + (Math.random() - 0.5) * 40,
        vx: 0,
        vy: 0,
      };
    });

    // Hub should be centered
    const hub = ringNodes.find(n => n.type === 'hub');
    if (hub) {
      positions[hub.id].x = centerX;
      positions[hub.id].y = centerY;
    }

    let iterations = 0;
    const maxIterations = 120;

    const simulate = () => {
      if (iterations >= maxIterations) {
        setNodePositions({ ...positions });
        return;
      }

      const alpha = 1 - iterations / maxIterations;

      // Repulsion between all nodes
      for (let i = 0; i < ringNodes.length; i++) {
        for (let j = i + 1; j < ringNodes.length; j++) {
          const a = positions[ringNodes[i].id];
          const b = positions[ringNodes[j].id];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const force = (800 * alpha) / (dist * dist);
          const fx = (dx / dist) * force;
          const fy = (dy / dist) * force;
          a.vx -= fx;
          a.vy -= fy;
          b.vx += fx;
          b.vy += fy;
        }
      }

      // Attraction along edges
      ringEdges.forEach(edge => {
        const a = positions[edge.from];
        const b = positions[edge.to];
        if (!a || !b) return;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const force = (dist - 100) * 0.02 * alpha;
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;
        a.vx += fx;
        a.vy += fy;
        b.vx -= fx;
        b.vy -= fy;
      });

      // Center gravity
      ringNodes.forEach(node => {
        const pos = positions[node.id];
        pos.vx += (centerX - pos.x) * 0.005 * alpha;
        pos.vy += (centerY - pos.y) * 0.005 * alpha;
      });

      // Apply velocities with damping
      ringNodes.forEach(node => {
        const pos = positions[node.id];
        pos.vx *= 0.6;
        pos.vy *= 0.6;
        pos.x += pos.vx;
        pos.y += pos.vy;
        // Boundary clamping
        pos.x = Math.max(40, Math.min(width - 40, pos.x));
        pos.y = Math.max(40, Math.min(height - 40, pos.y));
      });

      iterations++;
      if (iterations % 4 === 0) {
        setNodePositions({ ...positions });
      }
      animFrameRef.current = requestAnimationFrame(simulate);
    };

    animFrameRef.current = requestAnimationFrame(simulate);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [selectedRing]);

  const handleNodeClick = useCallback((node) => {
    setSelectedNode(prev => prev?.id === node.id ? null : node);
  }, []);

  const formatCurrency = (amount) => {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)} Cr`;
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)} L`;
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  return (
    <div className="network-graph-container glass-card">
      <div className="graph-header">
        <h3>🕸️ Fraud Network Graph</h3>
        <div className="ring-selector">
          {FRAUD_RINGS.map(ring => (
            <button
              key={ring.id}
              className={`ring-btn ${selectedRing === ring.id ? 'active' : ''}`}
              onClick={() => { setSelectedRing(ring.id); setSelectedNode(null); }}
              id={`ring-btn-${ring.id}`}
            >
              {ring.name.split(' ').slice(0, 2).join(' ')}
            </button>
          ))}
        </div>
      </div>

      <div className="graph-canvas">
        <svg ref={svgRef} style={{ width: '100%', height: '100%' }}>
          <defs>
            {/* Glow filter */}
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            {/* Animated gradient for edges */}
            <linearGradient id="edge-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(59, 130, 246, 0.15)" />
              <stop offset="50%" stopColor="rgba(139, 92, 246, 0.4)" />
              <stop offset="100%" stopColor="rgba(59, 130, 246, 0.15)" />
            </linearGradient>
          </defs>

          {/* Edges */}
          {ringEdges.map((edge, i) => {
            const from = nodePositions[edge.from];
            const to = nodePositions[edge.to];
            if (!from || !to) return null;
            return (
              <line
                key={`edge-${i}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke="rgba(139, 92, 246, 0.25)"
                strokeWidth={1.5}
                style={{ transition: 'all 0.3s ease' }}
              />
            );
          })}

          {/* Nodes */}
          {ringNodes.map(node => {
            const pos = nodePositions[node.id];
            if (!pos) return null;
            const style = NODE_STYLES[node.type];
            const isSelected = selectedNode?.id === node.id;

            return (
              <g
                key={node.id}
                onClick={() => handleNodeClick(node)}
                style={{ cursor: 'pointer', transition: 'all 0.3s ease' }}
              >
                {/* Outer glow ring */}
                {isSelected && (
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={style.radius + 8}
                    fill="none"
                    stroke={style.color}
                    strokeWidth={2}
                    opacity={0.4}
                    filter="url(#glow)"
                  />
                )}
                {/* Node circle */}
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={style.radius}
                  fill={`${style.color}20`}
                  stroke={style.color}
                  strokeWidth={isSelected ? 3 : 1.5}
                  filter={node.type === 'hub' ? 'url(#glow)' : undefined}
                />
                {/* Icon */}
                <text
                  x={pos.x}
                  y={pos.y + 1}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={style.radius * 0.8}
                  style={{ pointerEvents: 'none' }}
                >
                  {style.icon}
                </text>
                {/* Label */}
                <text
                  x={pos.x}
                  y={pos.y + style.radius + 14}
                  textAnchor="middle"
                  fill="var(--text-muted)"
                  fontSize="9"
                  fontFamily="var(--font-mono)"
                  style={{ pointerEvents: 'none' }}
                >
                  {node.label.length > 18 ? node.label.slice(0, 18) + '…' : node.label}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Node Detail Panel */}
        {selectedNode && ringInfo && (
          <div className="node-detail-panel">
            <h4>{NODE_STYLES[selectedNode.type].icon} {selectedNode.label}</h4>
            <div className="detail-row">
              <span className="label">Type</span>
              <span className="value">{NODE_STYLES[selectedNode.type].label}</span>
            </div>
            <div className="detail-row">
              <span className="label">Ring</span>
              <span className="value">{ringInfo.name}</span>
            </div>
            {selectedNode.amount && (
              <div className="detail-row">
                <span className="label">Amount Lost</span>
                <span className="value" style={{ color: 'var(--verdict-scam)' }}>
                  {formatCurrency(selectedNode.amount)}
                </span>
              </div>
            )}
            <div className="detail-row">
              <span className="label">Status</span>
              <span className="value" style={{
                color: ringInfo.status === 'active' ? 'var(--verdict-scam)' : 'var(--verdict-suspicious)',
              }}>
                {ringInfo.status === 'active' ? '🔴 Active' : '🟠 Under Investigation'}
              </span>
            </div>
            <div className="detail-row">
              <span className="label">Total Victims</span>
              <span className="value">{ringInfo.totalVictims}</span>
            </div>
            <div className="detail-row">
              <span className="label">Total Fraud</span>
              <span className="value">{formatCurrency(ringInfo.totalAmount)}</span>
            </div>
            <div className="detail-row">
              <span className="label">Arrest Probability</span>
              <span className="value">{Math.round(ringInfo.arrestProbability * 100)}%</span>
            </div>
            <div className="detail-row" style={{ borderBottom: 'none' }}>
              <span className="label">Operating States</span>
              <span className="value" style={{ fontSize: '0.72rem' }}>
                {ringInfo.operatingStates.join(', ')}
              </span>
            </div>
            <button
              style={{
                marginTop: '12px',
                width: '100%',
                padding: '8px',
                background: 'var(--accent-blue)',
                color: 'white',
                border: 'none',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.75rem',
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'var(--font-sans)',
              }}
              onClick={() => {
                alert(`Case Package Generated for ${ringInfo.name}\n\nVictims: ${ringInfo.totalVictims}\nTotal Fraud: ${formatCurrency(ringInfo.totalAmount)}\nPriority: ${ringInfo.priority.toUpperCase()}\nJurisdiction: ${ringInfo.operatingStates.join(', ')}\n\n[This would generate a court-ready PDF in production]`);
              }}
              id="btn-generate-case"
            >
              📄 Generate Case Package
            </button>
          </div>
        )}
      </div>

      <div className="graph-legend">
        {Object.entries(NODE_STYLES).map(([type, style]) => (
          <div className="legend-item" key={type}>
            <div className="legend-dot" style={{ background: style.color }}></div>
            <span>{style.icon} {style.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
