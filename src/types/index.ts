export type UserType = 'Customer' | 'Professional' | 'Admin';
export type UserStatus = 'Active' | 'Inactive' | 'Pending' | 'Suspended';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserType;
  status: UserStatus;
  joinedDate: string;
  avatar?: string;
  verified: boolean;
}

export type JobStatus = 'Requested' | 'Accepted' | 'In Progress' | 'Completed' | 'Cancelled' | 'No-Show';

export interface Job {
  id: string;
  customerId: string;
  customerName: string;
  professionalId: string;
  professionalName: string;
  status: JobStatus;
  amount: number;
  date: string;
  serviceType: string;
}

export type PaymentStatus = 'Succeeded' | 'Pending' | 'Failed' | 'Refunded' | 'On-Hold';

export interface Payment {
  id: string;
  jobId: string;
  amount: number;
  commission: number;
  stripeFee: number;
  netPayout: number;
  status: PaymentStatus;
  date: string;
  professionalName: string;
}

export interface Dispute {
  id: string;
  jobId: string;
  customerName: string;
  professionalName: string;
  amount: number;
  reason: string;
  status: 'Open' | 'Resolved' | 'Under Review';
  createdAt: string;
}

export interface AuditLog {
  id: string;
  adminName: string;
  action: string;
  target: string;
  details: string;
  timestamp: string;
}
