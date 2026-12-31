
export const dashboardStats = [
  {
    label: 'Total equipment',
    value: '24',
    detail: 'Across all locations',
    icon: '▤',
    color: 'teal',
  },
  {
    label: 'Operational',
    value: '18',
    detail: '75% of total equipment',
    icon: '✓',
    color: 'green',
  },
  {
    label: 'Needs attention',
    value: '04',
    detail: 'Requires inspection',
    icon: '!',
    color: 'amber',
  },
  {
    label: 'Critical alerts',
    value: '02',
    detail: 'Immediate action needed',
    icon: '⚠',
    color: 'red',
  },
];

export const devices = [
  {
    id: 'EQ-001',
    name: 'Cold Storage Unit A',
    category: 'Refrigeration',
    location: 'Warehouse · Zone A',
    temperature: '9.2°C',
    threshold: '2–5°C',
    status: 'Critical',
    lastSeen: 'Just now',
  },
  {
    id: 'EQ-002',
    name: 'Industrial Compressor 02',
    category: 'Compressor',
    location: 'Production · Zone B',
    temperature: '68°C',
    threshold: 'Below 80°C',
    status: 'Operational',
    lastSeen: '1 min ago',
  },
  {
    id: 'EQ-003',
    name: 'Water Pump Station 1',
    category: 'Pump',
    location: 'Utility · Zone C',
    temperature: '74°C',
    threshold: 'Below 70°C',
    status: 'Warning',
    lastSeen: '2 min ago',
  },
  {
    id: 'EQ-004',
    name: 'Generator Unit B',
    category: 'Generator',
    location: 'Power Room',
    temperature: '62°C',
    threshold: 'Below 85°C',
    status: 'Operational',
    lastSeen: '3 min ago',
  },
];

export const alerts = [
  {
    id: 'ALT-1042',
    title: 'Temperature threshold exceeded',
    device: 'Cold Storage Unit A',
    severity: 'Critical',
    time: '2 min ago',
    status: 'Open',
  },
  {
    id: 'ALT-1041',
    title: 'Unusual vibration detected',
    device: 'Water Pump Station 1',
    severity: 'Warning',
    time: '8 min ago',
    status: 'Acknowledged',
  },
  {
    id: 'ALT-1040',
    title: 'Temperature approaching limit',
    device: 'Industrial Compressor 02',
    severity: 'Info',
    time: '24 min ago',
    status: 'Open',
  },
];

export const activities = [
  {
    id: 1,
    user: 'Alex Carter',
    action: 'acknowledged alert',
    target: 'ALT-1041',
    time: '8 min ago',
    type: 'acknowledged',
  },
  {
    id: 2,
    user: 'System',
    action: 'generated a critical alert for',
    target: 'Cold Storage Unit A',
    time: '12 min ago',
    type: 'alert',
  },
  {
    id: 3,
    user: 'Maya Chen',
    action: 'updated equipment details for',
    target: 'Generator Unit B',
    time: '35 min ago',
    type: 'updated',
  },
  {
    id: 4,
    user: 'Alex Carter',
    action: 'added new equipment',
    target: 'Water Pump Station 1',
    time: '1 hr ago',
    type: 'added',
  },
];