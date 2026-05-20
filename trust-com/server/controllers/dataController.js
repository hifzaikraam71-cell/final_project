// Placeholder dashboard data — unique to TrustCom Admin Portal

const members = [
  { id: '1', name: 'Amina Rashid', email: 'amina.r@trustmail.io', status: 'active', joinDate: '2026-01-12', initials: 'AR' },
  { id: '2', name: 'Bilal Khan', email: 'bilal.k@trustmail.io', status: 'active', joinDate: '2026-01-18', initials: 'BK' },
  { id: '3', name: 'Sana Iqbal', email: 'sana.i@trustmail.io', status: 'pending', joinDate: '2026-02-03', initials: 'SI' },
  { id: '4', name: 'Omar Farooq', email: 'omar.f@trustmail.io', status: 'active', joinDate: '2026-02-14', initials: 'OF' },
  { id: '5', name: 'Zara Malik', email: 'zara.m@trustmail.io', status: 'inactive', joinDate: '2026-02-22', initials: 'ZM' },
  { id: '6', name: 'Hassan Ali', email: 'hassan.a@trustmail.io', status: 'active', joinDate: '2026-03-01', initials: 'HA' },
];

const savingsGroups = [
  { id: '1', name: 'Unity Circle', creator: 'Amina Rashid', members: 24, monthlyAmount: 15000, progress: 78, status: 'active' },
  { id: '2', name: 'Prosper Fund', creator: 'Bilal Khan', members: 18, monthlyAmount: 12000, progress: 62, status: 'active' },
  { id: '3', name: 'Horizon Pool', creator: 'Sana Iqbal', members: 12, monthlyAmount: 8500, progress: 45, status: 'pending' },
  { id: '4', name: 'Summit Savers', creator: 'Omar Farooq', members: 30, monthlyAmount: 20000, progress: 91, status: 'active' },
  { id: '5', name: 'Beacon Trust', creator: 'Zara Malik', members: 8, monthlyAmount: 5000, progress: 28, status: 'paused' },
];

const transactions = [
  { id: '1', member: 'Amina Rashid', group: 'Unity Circle', amount: 15000, type: 'deposit', date: '2026-05-18' },
  { id: '2', member: 'Bilal Khan', group: 'Prosper Fund', amount: 12000, type: 'deposit', date: '2026-05-17' },
  { id: '3', member: 'Omar Farooq', group: 'Summit Savers', amount: 20000, type: 'withdrawal', date: '2026-05-16' },
  { id: '4', member: 'Hassan Ali', group: 'Unity Circle', amount: 15000, type: 'deposit', date: '2026-05-15' },
];

const notifications = [
  { id: '1', title: 'New member registration', message: 'Sana Iqbal completed profile setup', time: '12 min ago', type: 'info' },
  { id: '2', title: 'Group milestone reached', message: 'Summit Savers hit 90% collection goal', time: '1 hr ago', type: 'success' },
  { id: '3', title: 'Verification pending', message: '3 documents awaiting review', time: '3 hrs ago', type: 'warning' },
  { id: '4', title: 'Monthly report ready', message: 'April 2026 analytics exported', time: 'Yesterday', type: 'info' },
];

const groupActivity = [
  { group: 'Unity Circle', action: 'Monthly collection completed', time: '2 hrs ago' },
  { group: 'Prosper Fund', action: 'New member joined', time: '5 hrs ago' },
  { group: 'Summit Savers', action: 'Payout scheduled', time: '1 day ago' },
  { group: 'Horizon Pool', action: 'Admin review requested', time: '2 days ago' },
];

export const getDashboardStats = (req, res) => {
  res.json({
    totalMembers: 2847,
    activeGroups: 156,
    monthlyCollections: 4285000,
    pendingRequests: 23,
    recentMembers: members.slice(0, 5),
    groupActivity,
    analytics: [
      { label: 'Member Growth', value: 82 },
      { label: 'Collection Rate', value: 94 },
      { label: 'Verification Speed', value: 67 },
      { label: 'Satisfaction Score', value: 88 },
    ],
    notifications,
    transactions,
  });
};

export const getMembers = (req, res) => {
  const { search, status } = req.query;
  let filtered = [...members];

  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (m) => m.name.toLowerCase().includes(q) || m.email.toLowerCase().includes(q)
    );
  }
  if (status && status !== 'all') {
    filtered = filtered.filter((m) => m.status === status);
  }

  res.json(filtered);
};

export const getVerificationStats = (req, res) => {
  res.json({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
    requests: [],
  });
};

export const getComplaintsStats = (req, res) => {
  res.json({
    open: 0,
    resolved: 0,
    highPriority: 0,
    complaints: [],
  });
};

export const getAnalytics = (req, res) => {
  res.json({
    revenue: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      data: [320000, 385000, 410000, 445000, 478000, 512000],
    },
    growth: [
      { label: 'New Members', value: '+12.4%', change: 'up' },
      { label: 'Active Groups', value: '+8.2%', change: 'up' },
      { label: 'Collections', value: '+15.7%', change: 'up' },
      { label: 'Churn Rate', value: '-2.1%', change: 'down' },
    ],
    monthlyStats: [
      { month: 'January', members: 2100, collections: 3200000 },
      { month: 'February', members: 2280, collections: 3450000 },
      { month: 'March', members: 2450, collections: 3680000 },
      { month: 'April', members: 2620, collections: 3950000 },
      { month: 'May', members: 2847, collections: 4285000 },
    ],
    activity: [65, 72, 68, 85, 78, 92, 88, 95, 90, 87, 93, 98],
  });
};
