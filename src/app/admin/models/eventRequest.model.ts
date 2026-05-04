export interface EventRequest {
  id: number;

  firstName: string;
  lastName: string;
  phone: string;
  email: string;

  eventType: string; // MARIAGE, SEMINAIRE, GROUPE, AUTRE
  eventDate: string;
  startTime: string;

  numberOfPersons: number;
  numberOfTaxis: number;

  tripType: string; // ALLER_SIMPLE, ALLER_RETOUR
  comment: string;

  createdAt: string;

  status: 'PENDING' | 'ACCEPTED' | 'REFUSED';

  adminResponse?: string;
}