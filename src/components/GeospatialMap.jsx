import { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import {
  FRAUD_HOTSPOTS, CYBER_CELLS, PATROL_RECOMMENDATIONS
} from '../data/mockGraphMapData';

// Map updater component to handle dynamic center/zoom changes
function MapUpdater({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom, { animate: true });
  }, [center, zoom, map]);
  return null;
}

export default function GeospatialMap() {
  const [activeWeek, setActiveWeek] = useState(1);
  const [activeLayer, setActiveLayer] = useState('all');
  const [isPlaying, setIsPlaying] = useState(false);
  const intervalRef = useRef(null);

  const mapCenter = [22.5, 78.5]; // Center of India
  const mapZoom = 5;

  // Filter hotspots by week and layer
  const filteredHotspots = FRAUD_HOTSPOTS.filter(h => {
    const weekMatch = h.week === activeWeek;
    const layerMatch = activeLayer === 'all' || h.type === activeLayer;
    return weekMatch && layerMatch;
  });

  // Time-lapse animation
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setActiveWeek(prev => {
          if (prev >= 4) {
            setIsPlaying(false);
            return 1;
          }
          return prev + 1;
        });
      }, 1500);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying]);

  const getHotspotColor = (type) => {
    switch (type) {
      case 'digital_arrest': return '#ef4444';
      case 'kyc_fraud': return '#f97316';
      case 'investment_scam': return '#a855f7';
      case 'job_scam': return '#3b82f6';
      case 'fake_customer_care': return '#eab308';
      case 'lottery_fraud': return '#06b6d4';
      default: return '#8b5cf6';
    }
  };

  const getHotspotRadius = (complaints) => {
    return Math.max(6, Math.min(25, complaints / 20));
  };

  const formatType = (type) => {
    return type.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  };

  const layers = [
    { id: 'all', label: 'All Types' },
    { id: 'digital_arrest', label: '🚨 Digital Arrest' },
    { id: 'kyc_fraud', label: '🏦 KYC Fraud' },
    { id: 'investment_scam', label: '📈 Investment' },
    { id: 'job_scam', label: '💼 Job Scam' },
  ];

  return (
    <div className="geospatial-container glass-card">
      <div className="map-header">
        <h3>🗺️ Geospatial Crime Intelligence</h3>
        <div className="map-controls">
          <div className="week-slider">
            <span>Week {activeWeek}</span>
            <input
              type="range"
              min="1"
              max="4"
              value={activeWeek}
              onChange={e => setActiveWeek(Number(e.target.value))}
              id="week-slider"
            />
            <button
              className="btn-play"
              onClick={() => setIsPlaying(!isPlaying)}
              id="btn-time-lapse"
            >
              {isPlaying ? '⏸ Pause' : '▶ Play'}
            </button>
          </div>
        </div>
      </div>

      {/* Layer toggles */}
      <div style={{
        padding: '8px 24px',
        borderBottom: '1px solid var(--glass-border)',
        display: 'flex',
        gap: '4px',
        flexWrap: 'wrap',
      }}>
        {layers.map(layer => (
          <button
            key={layer.id}
            className={`map-layer-btn ${activeLayer === layer.id ? 'active' : ''}`}
            onClick={() => setActiveLayer(layer.id)}
            id={`layer-btn-${layer.id}`}
          >
            {layer.label}
          </button>
        ))}
      </div>

      <div className="map-content">
        <div className="map-wrapper">
          <MapContainer
            center={mapCenter}
            zoom={mapZoom}
            style={{ height: '100%', width: '100%', background: '#111827' }}
            scrollWheelZoom={true}
            zoomControl={false}
          >
            <MapUpdater center={mapCenter} zoom={mapZoom} />
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              attribution='&copy; <a href="https://carto.com/">CARTO</a>'
            />

            {/* Fraud hotspot circles */}
            {filteredHotspots.map((hotspot, i) => (
              <CircleMarker
                key={`hotspot-${i}-${activeWeek}`}
                center={[hotspot.lat, hotspot.lng]}
                radius={getHotspotRadius(hotspot.complaints)}
                pathOptions={{
                  fillColor: getHotspotColor(hotspot.type),
                  fillOpacity: 0.6,
                  color: getHotspotColor(hotspot.type),
                  weight: 1.5,
                  opacity: 0.8,
                }}
              >
                <Popup>
                  <div style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '13px',
                    lineHeight: 1.5,
                    color: '#1e293b',
                  }}>
                    <strong style={{ fontSize: '14px' }}>{hotspot.city}</strong><br />
                    <span style={{
                      display: 'inline-block',
                      padding: '2px 6px',
                      borderRadius: '4px',
                      background: `${getHotspotColor(hotspot.type)}20`,
                      color: getHotspotColor(hotspot.type),
                      fontSize: '11px',
                      fontWeight: 600,
                      marginTop: '4px',
                    }}>
                      {formatType(hotspot.type)}
                    </span><br />
                    <span style={{ fontWeight: 600 }}>{hotspot.complaints}</span> complaints (Week {hotspot.week})
                  </div>
                </Popup>
              </CircleMarker>
            ))}

            {/* Cyber cell markers */}
            {CYBER_CELLS.map((cell, i) => (
              <CircleMarker
                key={`cell-${i}`}
                center={[cell.lat, cell.lng]}
                radius={5}
                pathOptions={{
                  fillColor: '#22c55e',
                  fillOpacity: 0.9,
                  color: '#16a34a',
                  weight: 2,
                }}
              >
                <Popup>
                  <div style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '13px',
                    lineHeight: 1.5,
                    color: '#1e293b',
                  }}>
                    <strong style={{ fontSize: '14px' }}>🏛️ {cell.name}</strong><br />
                    Officers: {cell.officers}<br />
                    Capacity: <span style={{
                      fontWeight: 600,
                      color: cell.capacity === 'high' ? '#16a34a' : cell.capacity === 'medium' ? '#f59e0b' : '#ef4444',
                    }}>{cell.capacity.toUpperCase()}</span>
                  </div>
                </Popup>
              </CircleMarker>
            ))}
          </MapContainer>
        </div>

        {/* Patrol Recommendations Sidebar */}
        <div className="patrol-sidebar">
          <h4>🎯 Patrol Priorities</h4>
          {PATROL_RECOMMENDATIONS.map((rec, i) => (
            <div key={i} className={`patrol-card ${rec.priority}`}>
              <div className="patrol-area">{rec.area}</div>
              <div className="patrol-reason">{rec.reason}</div>
              <div className="patrol-action">→ {rec.suggestedAction}</div>
            </div>
          ))}

          <h4 style={{ marginTop: '12px' }}>📊 Week {activeWeek} Summary</h4>
          <div style={{
            fontSize: '0.75rem',
            color: 'var(--text-secondary)',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Total Complaints</span>
              <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
                {filteredHotspots.reduce((sum, h) => sum + h.complaints, 0).toLocaleString()}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Active Hotspots</span>
              <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
                {filteredHotspots.length}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Cyber Cells</span>
              <span style={{ color: 'var(--verdict-safe)', fontWeight: 600 }}>
                {CYBER_CELLS.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
