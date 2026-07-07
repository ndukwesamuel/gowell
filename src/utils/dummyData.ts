export type ServiceType = 'mechanic' | 'vulcanizer' | 'tow';

export const SERVICE_META: Record<ServiceType, { label: string; icon: string }> = {
  mechanic:   { label: 'Mechanic',   icon: '🔧' },
  vulcanizer: { label: 'Vulcanizer', icon: '🛞' },
  tow:        { label: 'Tow Truck',  icon: '🚛' },
};

export const USER = {
  id:        'user_001',
  name:      'Esther Babatunde',
  firstName: 'Esther',
  phone:     '+234 801 234 5678',
  email:     'esther@email.com',
  initials:  'E',
  rating:    4.8,
  totalJobs: 14,
};

export const PROVIDER = {
  id:         'prov_001',
  name:       'Emeka Auto Fix',
  firstName:  'Emeka',
  initials:   'E',
  phone:      '+234 802 987 6543',
  email:      'emeka@email.com',
  rating:     4.9,
  totalJobs:  342,
  serviceType: 'mechanic' as ServiceType,
  isTopProvider: true,
};

export const NEARBY_PROVIDERS = [
  {
    id: 'prov_001', name: 'Emeka Auto Fix', initials: 'E', phone: '+234 802 987 6543',
    rating: 4.9, jobs: 342, serviceType: 'mechanic' as ServiceType,
    isVerified: true, isTop: true, latitude: 6.4385, longitude: 3.4170, distanceKm: 0.4, eta: 4,
  },
  {
    id: 'prov_002', name: 'Chidi Tyres', initials: 'C', phone: '+234 803 456 7890',
    rating: 4.7, jobs: 198, serviceType: 'vulcanizer' as ServiceType,
    isVerified: true, isTop: false, latitude: 6.4401, longitude: 3.4228, distanceKm: 0.8, eta: 4,
  },
  {
    id: 'prov_003', name: 'Lagos Tow Express', initials: 'L', phone: '+234 804 567 8901',
    rating: 4.85, jobs: 267, serviceType: 'tow' as ServiceType,
    isVerified: true, isTop: true, latitude: 6.4350, longitude: 3.4300, distanceKm: 1.2, eta: 9,
  },
];

export const HOME_LOCATION = {
  latitude:       6.4385,
  longitude:      3.4170,
  latitudeDelta:  0.01,
  longitudeDelta: 0.01,
  address:        'Lekki Phase 1, Lagos',
};

export const ACTIVE_REQUEST = {
  id:            'req_001',
  serviceType:   'vulcanizer' as ServiceType,
  customerLocation: 'Lekki Phase 1, Lagos',
  issue:         'Flat tyre, front right',
  provider:      NEARBY_PROVIDERS[1],
  eta:           4,
  distanceKm:    0.8,
  estCostMin:    2000,
  estCostMax:    3500,
  finalCost:     3200,
  code:          '7A4K',
};

export const JOB_HISTORY = [
  { id: 'j1', providerName: 'Chidi Tyres',       initials: 'C', date: 'Today',      time: '9:22 AM',  serviceType: 'vulcanizer' as ServiceType, location: 'Lekki Phase 1',   cost: 3200, status: 'completed' },
  { id: 'j2', providerName: 'Emeka Auto Fix',    initials: 'E', date: 'Yesterday',  time: '7:15 PM',  serviceType: 'mechanic'   as ServiceType, location: 'Victoria Island', cost: 5500, status: 'completed' },
  { id: 'j3', providerName: 'Lagos Tow Express', initials: 'L', date: 'Mon, Jun 9', time: '2:10 PM',  serviceType: 'tow'        as ServiceType, location: 'Ikeja GRA',       cost: 0,    status: 'cancelled' },
  { id: 'j4', providerName: 'Bisi Mechanics',    initials: 'B', date: 'Sun, Jun 8', time: '10:45 AM', serviceType: 'mechanic'   as ServiceType, location: 'Ajah',            cost: 4200, status: 'completed' },
];

export const NOTIFICATIONS = [
  { id: 'n1', icon: '🎉', bg: 'green', title: 'Service completed!',     body: 'Your vulcanizer job is done. Total: ₦3,200.',         time: 'Just now',   unread: true  },
  { id: 'n2', icon: '🛞', bg: 'amber', title: 'Chidi is 2 min away',    body: 'Your vulcanizer is approaching your location.',        time: '10 min ago', unread: true  },
  { id: 'n3', icon: '💳', bg: 'green', title: 'Payment successful',     body: '₦3,200 paid via cash.',                                time: 'Yesterday',  unread: false },
  { id: 'n4', icon: '🎁', bg: 'amber', title: '₦500 referral bonus!',   body: 'Your friend Tunde joined GoWell using your code.',     time: 'Mon',        unread: false },
];

export const ONBOARDING_SLIDES = [
  { id: 1, emoji: '🔧', title: 'Help is always nearby',  subtitle: 'Connect instantly with verified mechanics, vulcanizers, and tow trucks wherever you break down.' },
  { id: 2, emoji: '📍', title: 'Live Tracking',           subtitle: 'Watch your provider arrive in real time, from request to repair.' },
  { id: 3, emoji: '🛡️', title: 'Verified Providers',      subtitle: 'Every provider on GoWell is vetted and rated by the community.' },
];

export const DEMO_OTP = '123456';

export const FAQS = [
  { id: 'f1', question: 'How do I cancel a request?',         answer: 'You can cancel for free before a provider accepts. After acceptance, a small fee may apply.' },
  { id: 'f2', question: 'How are providers verified?',         answer: 'All providers submit a government ID and undergo manual verification before activation.' },
  { id: 'f3', question: 'What payment methods are supported?', answer: 'Cash, bank transfer, and card payments are all supported at the end of a job.' },
  { id: 'f4', question: 'What if no provider is nearby?',      answer: 'GoWell will widen the search radius automatically and notify you once a provider is found.' },
  { id: 'f5', question: 'How do I become a provider?',         answer: 'Tap "Become a Provider" on the login screen and submit your documents for verification.' },
];

export const PROVIDER_JOB_HISTORY = [
  { id: 'pj1', customerName: 'Esther B.', initials: 'E', location: 'Lekki Phase 1 → On-site', time: 'Today 9:22 AM',     earn: 2880, serviceType: 'vulcanizer' as ServiceType },
  { id: 'pj2', customerName: 'Tunde A.',  initials: 'T', location: 'Ajah → On-site',           time: 'Today 8:00 AM',     earn: 3150, serviceType: 'mechanic'   as ServiceType },
  { id: 'pj3', customerName: 'Ngozi B.',  initials: 'N', location: 'Ikeja → On-site',           time: 'Yesterday 5:45 PM', earn: 4500, serviceType: 'mechanic'   as ServiceType },
  { id: 'pj4', customerName: 'Bisi K.',   initials: 'B', location: 'VI → On-site',              time: 'Yesterday 2:00 PM', earn: 6300, serviceType: 'tow'        as ServiceType },
];

export const PROVIDER_EARNINGS = {
  today:      18400,
  thisWeek:   86400,
  lastWeek:   71200,
  todayJobs:  8,
  weeklyChart: [
    { day: 'Mon', amount: 9200  },
    { day: 'Tue', amount: 14500 },
    { day: 'Wed', amount: 11000 },
    { day: 'Thu', amount: 19800 },
    { day: 'Fri', amount: 22400 },
    { day: 'Sat', amount: 17100 },
    { day: 'Sun', amount: 18400 },
  ],
};

export const WALLET = { balance: 12500, currency: '₦' };

export const TRANSACTIONS = [
  { id: 'tx1', icon: '🛞', type: 'debit'  as const, label: 'Vulcanizer — Lekki Phase 1', date: 'Today 9:22 AM',     amount: 3200 },
  { id: 'tx2', icon: '➕', type: 'credit' as const, label: 'Wallet Top-up',               date: 'Yesterday 6:00 PM', amount: 5000 },
  { id: 'tx3', icon: '🔧', type: 'debit'  as const, label: 'Mechanic — Victoria Island',  date: 'Yesterday 7:15 PM', amount: 5500 },
  { id: 'tx4', icon: '🎁', type: 'credit' as const, label: 'Referral Bonus',              date: 'Mon 12:00 PM',      amount: 500  },
];
