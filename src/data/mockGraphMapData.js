/**
 * Mock data for Fraud Network Graph and Geospatial Crime Map
 * Simulates realistic Indian cybercrime data for hackathon demo.
 */

// ─── Fraud Network Graph Data ─────────────────────────────────────────────

export const FRAUD_RINGS = [
  {
    id: 'ring-001',
    name: 'Jharkhand Digital Arrest Ring',
    status: 'active',
    discoveredDate: '2024-08-15',
    totalVictims: 47,
    totalAmount: 8420000,
    operatingStates: ['Jharkhand', 'Delhi', 'Maharashtra'],
    arrestProbability: 0.72,
    priority: 'critical',
  },
  {
    id: 'ring-002',
    name: 'Rajasthan KYC Fraud Network',
    status: 'active',
    discoveredDate: '2024-09-02',
    totalVictims: 123,
    totalAmount: 3150000,
    operatingStates: ['Rajasthan', 'Gujarat', 'Madhya Pradesh'],
    arrestProbability: 0.45,
    priority: 'high',
  },
  {
    id: 'ring-003',
    name: 'Hyderabad Investment Scam Cell',
    status: 'under_investigation',
    discoveredDate: '2024-10-11',
    totalVictims: 89,
    totalAmount: 24500000,
    operatingStates: ['Telangana', 'Andhra Pradesh', 'Karnataka'],
    arrestProbability: 0.38,
    priority: 'critical',
  },
  {
    id: 'ring-004',
    name: 'Bihar Job Scam Ring',
    status: 'active',
    discoveredDate: '2024-11-05',
    totalVictims: 210,
    totalAmount: 1820000,
    operatingStates: ['Bihar', 'Uttar Pradesh', 'West Bengal'],
    arrestProbability: 0.55,
    priority: 'medium',
  },
];

export const GRAPH_NODES = [
  // Ring 1 — Digital Arrest
  { id: 'phone-1a', type: 'phone', label: '+91-9876XXXX01', ring: 'ring-001' },
  { id: 'phone-1b', type: 'phone', label: '+91-9876XXXX02', ring: 'ring-001' },
  { id: 'phone-1c', type: 'phone', label: '+91-7654XXXX03', ring: 'ring-001' },
  { id: 'bank-1a', type: 'mule_account', label: 'HDFC-XXXX4521', ring: 'ring-001' },
  { id: 'bank-1b', type: 'mule_account', label: 'SBI-XXXX8832', ring: 'ring-001' },
  { id: 'v1', type: 'victim', label: 'Victim A (Delhi)', ring: 'ring-001', amount: 200000 },
  { id: 'v2', type: 'victim', label: 'Victim B (Mumbai)', ring: 'ring-001', amount: 350000 },
  { id: 'v3', type: 'victim', label: 'Victim C (Pune)', ring: 'ring-001', amount: 150000 },
  { id: 'v4', type: 'victim', label: 'Victim D (Noida)', ring: 'ring-001', amount: 500000 },
  { id: 'hub-1', type: 'hub', label: 'Ring Leader (Deoghar)', ring: 'ring-001' },
  // Ring 2 — KYC Fraud
  { id: 'phone-2a', type: 'phone', label: '+91-8765XXXX11', ring: 'ring-002' },
  { id: 'phone-2b', type: 'phone', label: '+91-8765XXXX12', ring: 'ring-002' },
  { id: 'bank-2a', type: 'mule_account', label: 'PNB-XXXX7712', ring: 'ring-002' },
  { id: 'bank-2b', type: 'mule_account', label: 'BOB-XXXX3301', ring: 'ring-002' },
  { id: 'v5', type: 'victim', label: 'Victim E (Jaipur)', ring: 'ring-002', amount: 45000 },
  { id: 'v6', type: 'victim', label: 'Victim F (Ahmedabad)', ring: 'ring-002', amount: 32000 },
  { id: 'v7', type: 'victim', label: 'Victim G (Bhopal)', ring: 'ring-002', amount: 28000 },
  { id: 'hub-2', type: 'hub', label: 'Ring Operator (Bharatpur)', ring: 'ring-002' },
  // Ring 3 — Investment Scam
  { id: 'phone-3a', type: 'phone', label: '+91-7777XXXX21', ring: 'ring-003' },
  { id: 'bank-3a', type: 'mule_account', label: 'Kotak-XXXX9901', ring: 'ring-003' },
  { id: 'bank-3b', type: 'mule_account', label: 'ICICI-XXXX5543', ring: 'ring-003' },
  { id: 'bank-3c', type: 'mule_account', label: 'Crypto Wallet-0x4f…', ring: 'ring-003' },
  { id: 'v8', type: 'victim', label: 'Victim H (Hyderabad)', ring: 'ring-003', amount: 1200000 },
  { id: 'v9', type: 'victim', label: 'Victim I (Bangalore)', ring: 'ring-003', amount: 850000 },
  { id: 'v10', type: 'victim', label: 'Victim J (Chennai)', ring: 'ring-003', amount: 2500000 },
  { id: 'hub-3', type: 'hub', label: 'Ring Boss (Cyberabad)', ring: 'ring-003' },
];

export const GRAPH_EDGES = [
  // Ring 1 connections
  { from: 'hub-1', to: 'phone-1a' }, { from: 'hub-1', to: 'phone-1b' }, { from: 'hub-1', to: 'phone-1c' },
  { from: 'hub-1', to: 'bank-1a' }, { from: 'hub-1', to: 'bank-1b' },
  { from: 'phone-1a', to: 'v1' }, { from: 'phone-1a', to: 'v2' },
  { from: 'phone-1b', to: 'v3' }, { from: 'phone-1c', to: 'v4' },
  { from: 'v1', to: 'bank-1a' }, { from: 'v2', to: 'bank-1a' },
  { from: 'v3', to: 'bank-1b' }, { from: 'v4', to: 'bank-1b' },
  // Ring 2 connections
  { from: 'hub-2', to: 'phone-2a' }, { from: 'hub-2', to: 'phone-2b' },
  { from: 'hub-2', to: 'bank-2a' }, { from: 'hub-2', to: 'bank-2b' },
  { from: 'phone-2a', to: 'v5' }, { from: 'phone-2a', to: 'v6' },
  { from: 'phone-2b', to: 'v7' },
  { from: 'v5', to: 'bank-2a' }, { from: 'v6', to: 'bank-2b' }, { from: 'v7', to: 'bank-2a' },
  // Ring 3 connections
  { from: 'hub-3', to: 'phone-3a' },
  { from: 'hub-3', to: 'bank-3a' }, { from: 'hub-3', to: 'bank-3b' }, { from: 'hub-3', to: 'bank-3c' },
  { from: 'phone-3a', to: 'v8' }, { from: 'phone-3a', to: 'v9' }, { from: 'phone-3a', to: 'v10' },
  { from: 'v8', to: 'bank-3a' }, { from: 'v9', to: 'bank-3b' }, { from: 'v10', to: 'bank-3c' },
];

export const NODE_STYLES = {
  hub: { color: '#ef4444', radius: 22, icon: '👤', label: 'Ring Leader' },
  phone: { color: '#f97316', radius: 14, icon: '📱', label: 'Suspect Phone' },
  mule_account: { color: '#eab308', radius: 16, icon: '🏦', label: 'Mule Account' },
  victim: { color: '#3b82f6', radius: 12, icon: '🧑', label: 'Victim' },
};

// ─── Geospatial Data — Indian City Hotspots ───────────────────────────────

export const FRAUD_HOTSPOTS = [
  // Week 1 data
  { city: 'Delhi', lat: 28.6139, lng: 77.2090, complaints: 342, type: 'digital_arrest', week: 1 },
  { city: 'Mumbai', lat: 19.0760, lng: 72.8777, complaints: 289, type: 'kyc_fraud', week: 1 },
  { city: 'Bangalore', lat: 12.9716, lng: 77.5946, complaints: 198, type: 'investment_scam', week: 1 },
  { city: 'Hyderabad', lat: 17.3850, lng: 78.4867, complaints: 176, type: 'investment_scam', week: 1 },
  { city: 'Chennai', lat: 13.0827, lng: 80.2707, complaints: 145, type: 'kyc_fraud', week: 1 },
  { city: 'Kolkata', lat: 22.5726, lng: 88.3639, complaints: 134, type: 'job_scam', week: 1 },
  { city: 'Pune', lat: 18.5204, lng: 73.8567, complaints: 121, type: 'digital_arrest', week: 1 },
  { city: 'Jaipur', lat: 26.9124, lng: 75.7873, complaints: 98, type: 'kyc_fraud', week: 1 },
  { city: 'Lucknow', lat: 26.8467, lng: 80.9462, complaints: 87, type: 'digital_arrest', week: 1 },
  { city: 'Ahmedabad', lat: 23.0225, lng: 72.5714, complaints: 76, type: 'kyc_fraud', week: 1 },
  { city: 'Noida', lat: 28.5355, lng: 77.3910, complaints: 112, type: 'digital_arrest', week: 1 },
  { city: 'Gurugram', lat: 28.4595, lng: 77.0266, complaints: 95, type: 'fake_customer_care', week: 1 },
  { city: 'Chandigarh', lat: 30.7333, lng: 76.7794, complaints: 54, type: 'job_scam', week: 1 },
  { city: 'Bhopal', lat: 23.2599, lng: 77.4126, complaints: 42, type: 'lottery_fraud', week: 1 },
  { city: 'Indore', lat: 22.7196, lng: 75.8577, complaints: 38, type: 'investment_scam', week: 1 },

  // Week 2 data (growing hotspots)
  { city: 'Delhi', lat: 28.6139, lng: 77.2090, complaints: 412, type: 'digital_arrest', week: 2 },
  { city: 'Mumbai', lat: 19.0760, lng: 72.8777, complaints: 315, type: 'kyc_fraud', week: 2 },
  { city: 'Bangalore', lat: 12.9716, lng: 77.5946, complaints: 245, type: 'investment_scam', week: 2 },
  { city: 'Hyderabad', lat: 17.3850, lng: 78.4867, complaints: 221, type: 'investment_scam', week: 2 },
  { city: 'Chennai', lat: 13.0827, lng: 80.2707, complaints: 167, type: 'kyc_fraud', week: 2 },
  { city: 'Kolkata', lat: 22.5726, lng: 88.3639, complaints: 189, type: 'job_scam', week: 2 },
  { city: 'Pune', lat: 18.5204, lng: 73.8567, complaints: 156, type: 'digital_arrest', week: 2 },
  { city: 'Jaipur', lat: 26.9124, lng: 75.7873, complaints: 142, type: 'kyc_fraud', week: 2 },
  { city: 'Lucknow', lat: 26.8467, lng: 80.9462, complaints: 118, type: 'digital_arrest', week: 2 },
  { city: 'Ahmedabad', lat: 23.0225, lng: 72.5714, complaints: 95, type: 'kyc_fraud', week: 2 },
  { city: 'Noida', lat: 28.5355, lng: 77.3910, complaints: 155, type: 'digital_arrest', week: 2 },
  { city: 'Gurugram', lat: 28.4595, lng: 77.0266, complaints: 128, type: 'fake_customer_care', week: 2 },
  { city: 'Deoghar', lat: 24.4764, lng: 86.6944, complaints: 67, type: 'digital_arrest', week: 2 },
  { city: 'Bharatpur', lat: 27.2173, lng: 77.4901, complaints: 89, type: 'kyc_fraud', week: 2 },

  // Week 3 data
  { city: 'Delhi', lat: 28.6139, lng: 77.2090, complaints: 478, type: 'digital_arrest', week: 3 },
  { city: 'Mumbai', lat: 19.0760, lng: 72.8777, complaints: 356, type: 'kyc_fraud', week: 3 },
  { city: 'Bangalore', lat: 12.9716, lng: 77.5946, complaints: 312, type: 'investment_scam', week: 3 },
  { city: 'Hyderabad', lat: 17.3850, lng: 78.4867, complaints: 287, type: 'investment_scam', week: 3 },
  { city: 'Chennai', lat: 13.0827, lng: 80.2707, complaints: 198, type: 'kyc_fraud', week: 3 },
  { city: 'Kolkata', lat: 22.5726, lng: 88.3639, complaints: 234, type: 'job_scam', week: 3 },
  { city: 'Pune', lat: 18.5204, lng: 73.8567, complaints: 189, type: 'digital_arrest', week: 3 },
  { city: 'Jaipur', lat: 26.9124, lng: 75.7873, complaints: 178, type: 'kyc_fraud', week: 3 },
  { city: 'Lucknow', lat: 26.8467, lng: 80.9462, complaints: 156, type: 'digital_arrest', week: 3 },
  { city: 'Ahmedabad', lat: 23.0225, lng: 72.5714, complaints: 134, type: 'kyc_fraud', week: 3 },

  // Week 4 data
  { city: 'Delhi', lat: 28.6139, lng: 77.2090, complaints: 523, type: 'digital_arrest', week: 4 },
  { city: 'Mumbai', lat: 19.0760, lng: 72.8777, complaints: 398, type: 'kyc_fraud', week: 4 },
  { city: 'Bangalore', lat: 12.9716, lng: 77.5946, complaints: 367, type: 'investment_scam', week: 4 },
  { city: 'Hyderabad', lat: 17.3850, lng: 78.4867, complaints: 345, type: 'investment_scam', week: 4 },
  { city: 'Chennai', lat: 13.0827, lng: 80.2707, complaints: 223, type: 'kyc_fraud', week: 4 },
  { city: 'Kolkata', lat: 22.5726, lng: 88.3639, complaints: 267, type: 'job_scam', week: 4 },
];

// ─── Enforcement Coverage ─────────────────────────────────────────────────

export const CYBER_CELLS = [
  { city: 'Delhi', lat: 28.6300, lng: 77.2200, name: 'Delhi Cyber Crime Cell', officers: 45, capacity: 'high' },
  { city: 'Mumbai', lat: 19.0800, lng: 72.8800, name: 'Mumbai Cyber Police Station', officers: 38, capacity: 'high' },
  { city: 'Bangalore', lat: 12.9800, lng: 77.5900, name: 'CID Cyber Crime, Karnataka', officers: 22, capacity: 'medium' },
  { city: 'Hyderabad', lat: 17.3900, lng: 78.4900, name: 'Cyberabad Police', officers: 28, capacity: 'high' },
  { city: 'Chennai', lat: 13.0850, lng: 80.2750, name: 'TN Cyber Crime Wing', officers: 15, capacity: 'medium' },
  { city: 'Kolkata', lat: 22.5750, lng: 88.3650, name: 'Kolkata Cyber Cell', officers: 12, capacity: 'low' },
];

// ─── Patrol Recommendations ──────────────────────────────────────────────

export const PATROL_RECOMMENDATIONS = [
  {
    area: 'South Delhi — Saket, Malviya Nagar',
    reason: 'Digital arrest complaint surge: +38% in 7 days',
    priority: 'critical',
    suggestedAction: 'Deploy 2 additional cyber response teams',
  },
  {
    area: 'Mumbai Western Suburbs — Andheri, Goregaon',
    reason: 'KYC fraud cluster: 45 reports from same ward',
    priority: 'high',
    suggestedAction: 'Establish temporary cyber help desk at Andheri station',
  },
  {
    area: 'Kolkata — Salt Lake, New Town',
    reason: 'Job scam targeting fresh graduates: 67 complaints in 2 weeks',
    priority: 'high',
    suggestedAction: 'College awareness drive + monitor 3 suspect phone numbers',
  },
  {
    area: 'Jaipur — Vaishali Nagar, Mansarovar',
    reason: 'Emerging KYC fraud hotspot with no cyber cell coverage',
    priority: 'medium',
    suggestedAction: 'Recommend opening new cyber help desk — nearest cell is 12km away',
  },
  {
    area: 'Deoghar — Jasidih Block',
    reason: 'Suspected call centre origin for Digital Arrest Ring 001',
    priority: 'critical',
    suggestedAction: 'Joint operation with Jharkhand state cyber cell, surveillance warrant recommended',
  },
];

// ─── Statistics for Dashboard ─────────────────────────────────────────────

export const DASHBOARD_STATS = {
  totalComplaints: 4892,
  activeRings: 4,
  totalVictimsIdentified: 469,
  totalAmountFraud: 37890000,
  complaintsThisWeek: 523,
  weekOverWeekChange: 9.4,
  topFraudType: 'Digital Arrest',
  topCity: 'Delhi',
};
