import type { User, Job, Payment, Dispute, AuditLog } from '../types/index.ts';
import { subDays, format } from 'date-fns';

const generateUsers = (): User[] => [
  { id: '1', name: 'Alex Johnson', email: 'alex@example.com', role: 'Customer', status: 'Active', joinedDate: '2023-11-12', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex', verified: true },
  { id: '2', name: 'Sarah Smith', email: 'sarah@design.co', role: 'Professional', status: 'Active', joinedDate: '2023-12-01', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah', verified: true },
  { id: '3', name: 'Michael Brown', email: 'mike@tech.io', role: 'Professional', status: 'Pending', joinedDate: '2024-01-15', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike', verified: false },
  { id: '4', name: 'Emily Davis', email: 'emily@hello.com', role: 'Customer', status: 'Active', joinedDate: '2024-02-20', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily', verified: true },
  { id: '5', name: 'David Wilson', email: 'david@corp.net', role: 'Customer', status: 'Inactive', joinedDate: '2023-10-05', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David', verified: false },
  { id: '6', name: 'Jessica Taylor', email: 'jess@service.pro', role: 'Professional', status: 'Active', joinedDate: '2023-12-10', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica', verified: true },
];

const generateJobs = (users: User[]): Job[] => [
  { id: 'JOB-001', customerId: '1', customerName: 'Alex Johnson', professionalId: '2', professionalName: 'Sarah Smith', status: 'Completed', amount: 150.00, date: '2024-03-25', serviceType: 'UI Design' },
  { id: 'JOB-002', customerId: '4', customerName: 'Emily Davis', professionalId: '2', professionalName: 'Sarah Smith', status: 'In Progress', amount: 320.00, date: '2024-04-01', serviceType: 'Branding' },
  { id: 'JOB-003', customerId: '1', customerName: 'Alex Johnson', professionalId: '3', professionalName: 'Michael Brown', status: 'Requested', amount: 75.00, date: '2024-04-05', serviceType: 'Copywriting' },
  { id: 'JOB-004', customerId: '5', customerName: 'David Wilson', professionalId: '6', professionalName: 'Jessica Taylor', status: 'Cancelled', amount: 45.00, date: '2024-03-20', serviceType: 'Social Media' },
  { id: 'JOB-005', customerId: '4', customerName: 'Emily Davis', professionalId: '6', professionalName: 'Jessica Taylor', status: 'Completed', amount: 120.00, date: '2024-03-28', serviceType: 'Translation' },
];

const generatePayments = (jobs: Job[]): Payment[] => [
  { id: 'PAY-101', jobId: 'JOB-001', amount: 150.00, commission: 22.50, stripeFee: 4.65, netPayout: 122.85, status: 'Succeeded', date: '2024-03-26', professionalName: 'Sarah Smith' },
  { id: 'PAY-105', jobId: 'JOB-005', amount: 120.00, commission: 18.00, stripeFee: 3.78, netPayout: 98.22, status: 'Succeeded', date: '2024-03-29', professionalName: 'Jessica Taylor' },
  { id: 'PAY-102', jobId: 'JOB-002', amount: 320.00, commission: 48.00, stripeFee: 9.58, netPayout: 262.42, status: 'Pending', date: '2024-04-02', professionalName: 'Sarah Smith' },
];

const generateDisputes = (): Dispute[] => [
  { id: 'DSP-001', jobId: 'JOB-001', customerName: 'Alex Johnson', professionalName: 'Sarah Smith', amount: 150.00, reason: 'Service not as described', status: 'Resolved', createdAt: '2024-03-27' },
  { id: 'DSP-002', jobId: 'JOB-004', customerName: 'David Wilson', professionalName: 'Jessica Taylor', amount: 45.00, reason: 'Professional no-show', status: 'Under Review', createdAt: '2024-04-05' },
];

const generateAuditLogs = (): AuditLog[] => [
  { id: 'LOG-001', adminName: 'Chief Admin', action: 'Account Verification', target: 'Michael Brown', details: 'Professional documents verified and account approved.', timestamp: '2024-04-05 10:30:15' },
  { id: 'LOG-002', adminName: 'Support Lead', action: 'Refund Processed', target: 'JOB-004', details: 'Full refund issued based on policy.', timestamp: '2024-04-04 15:45:00' },
  { id: 'LOG-003', adminName: 'System', action: 'Automatic Payout', target: 'PAY-101', details: 'Payout released automatically after 24h of job completion.', timestamp: '2024-03-26 12:00:00' },
];

export const MOCK_USERS = generateUsers();
export const MOCK_JOBS = generateJobs(MOCK_USERS);
export const MOCK_PAYMENTS = generatePayments(MOCK_JOBS);
export const MOCK_DISPUTES = generateDisputes();
export const MOCK_AUDIT_LOGS = generateAuditLogs();

export const CHART_REVENUE_DATA = Array.from({ length: 7 }, (_, i) => ({
  name: format(subDays(new Date(), 6 - i), 'MMM dd'),
  revenue: Math.floor(Math.random() * 5000) + 1000,
  fees: Math.floor(Math.random() * 800) + 200,
}));

export const CHART_JOBS_DATA = Array.from({ length: 7 }, (_, i) => ({
  name: format(subDays(new Date(), 6 - i), 'MMM dd'),
  completed: Math.floor(Math.random() * 50) + 20,
  cancelled: Math.floor(Math.random() * 10) + 2,
}));
