export interface B2BRequest {
  id: number;
  companyName: string;
  contactName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  serviceType: string;
  dailyRides: string;
  frequency: string;
  schedule: string;
  usersCount: string;
  comment: string;
  createdAt: string;
  status: 'PENDING' | 'ACCEPTED' | 'REFUSED';
  adminResponse?: string;
}