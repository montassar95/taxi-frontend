export interface Booking {
  id: number;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  pickupAddress: string;
  dropoffAddress: string;
  bookingDateTime: string;
  tripType: string;
  comment: string;
  createdAt: string;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED';
}