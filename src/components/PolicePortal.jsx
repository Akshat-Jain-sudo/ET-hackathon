import NetworkGraph from './NetworkGraph';
import GeospatialMap from './GeospatialMap';
import { DASHBOARD_STATS } from '../data/mockGraphMapData';

export default function PolicePortal() {
  const formatCurrency = (amount) => {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)} Cr`;
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)} L`;
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const stats = [
    {
      value: DASHBOARD_STATS.totalComplaints.toLocaleString(),
      label: 'Total Complaints',
      change: `+${DASHBOARD_STATS.weekOverWeekChange}% WoW`,
      positive: false,
    },
    {
      value: DASHBOARD_STATS.activeRings,
      label: 'Active Fraud Rings',
      change: '2 critical priority',
      positive: false,
    },
    {
      value: DASHBOARD_STATS.totalVictimsIdentified.toLocaleString(),
      label: 'Victims Identified',
      change: 'Across 8 states',
      positive: false,
    },
    {
      value: formatCurrency(DASHBOARD_STATS.totalAmountFraud),
      label: 'Total Fraud Amount',
      change: DASHBOARD_STATS.topFraudType,
      positive: false,
    },
    {
      value: DASHBOARD_STATS.complaintsThisWeek,
      label: 'This Week',
      change: `Top: ${DASHBOARD_STATS.topCity}`,
      positive: false,
    },
  ];

  return (
    <div className="police-portal">
      {/* Stats Bar */}
      <div className="police-stats">
        {stats.map((stat, i) => (
          <div key={i} className="stat-card glass-card">
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
            <div className={`stat-change ${stat.positive ? 'positive' : ''}`}>
              {stat.change}
            </div>
          </div>
        ))}
      </div>

      {/* Graph + Map */}
      <div className="police-content">
        <NetworkGraph />
        <GeospatialMap />
      </div>
    </div>
  );
}
