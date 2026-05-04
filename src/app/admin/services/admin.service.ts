import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// ─── Interfaces ──────────────────────────────────────────────────────────────

export interface AdminStats {
  totalRides: number;
  pendingRides: number;
  acceptedRides: number;
  inProgressRides: number;
  doneRides: number;
  cancelledRides: number;
  totalDrivers: number;
  availableDrivers: number;
}

export interface AdminRide {
  id: number;
  passengerName: string;
  pickupAddress: string;
  dropoffAddress: string;
  pickupLat: number;
  pickupLng: number;
  status: string;
  rideDateTime: string;
  spontaneous: boolean;
  driver?: { id: number; name: string };
}

export interface AdminDriver {
  id: number;
  name: string;
  username: string;
  available: boolean;
  role: string;
}

// Correspond à UnifiedRequestDto.java
export interface Request {
  id: number;
  type: 'booking' | 'event' | 'b2b';
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED';
  createdAt: string;

  // communs
  name: string;
  phone: string;
  email: string;
  comment?: string;

  // booking
  pickup?: string;
  dropoff?: string;
  rideDate?: string;
  tripType?: string;

  // event
  eventType?: string;
  eventDate?: string;
  startTime?: string;
  numberOfPersons?: number;
  numberOfTaxis?: number;

  // b2b
  companyName?: string;
  contactName?: string;
  address?: string;
  city?: string;
  serviceType?: string;
  dailyRides?: string;
  frequency?: string;
  schedule?: string;
  usersCount?: string;
}

// ─── Service ─────────────────────────────────────────────────────────────────

@Injectable({ providedIn: 'root' })
export class AdminService {
  private api = 'https://taxi-backend-1-pnbu.onrender.com/api';

  constructor(private http: HttpClient) {}

  private get headers() {
    return { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } };
  }

  // ── Auth ──────────────────────────────────────────────────────────────────
  login(username: string, password: string): Observable<any> {
    return this.http.post(`${this.api}/auth/login`, { username, password });
  }

  // ── Stats ─────────────────────────────────────────────────────────────────
  getStats(): Observable<AdminStats> {
    return this.http.get<AdminStats>(`${this.api}/admin/stats`, this.headers);
  }

  // ── Drivers ───────────────────────────────────────────────────────────────
  getDrivers(): Observable<AdminDriver[]> {
    return this.http.get<AdminDriver[]>(`${this.api}/admin/drivers`, this.headers);
  }

  // ── Rides ─────────────────────────────────────────────────────────────────
  getRides(): Observable<AdminRide[]> {
    return this.http.get<AdminRide[]>(`${this.api}/admin/rides`, this.headers);
  }

  createAndBroadcast(data: {
    passengerName: string;
    pickupAddress: string;
    dropoffAddress: string;
    pickupLat: number;
    pickupLng: number;
  }): Observable<AdminRide> {
    return this.http.post<AdminRide>(`${this.api}/admin/rides/create`, data, this.headers);
  }

  assignToDriver(rideId: number, driverId: number): Observable<AdminRide> {
    return this.http.post<AdminRide>(
      `${this.api}/admin/rides/${rideId}/assign/${driverId}`,
      {}, this.headers
    );
  }

  // ── Requests unifiées (remplace les 6 méthodes booking/event/b2b) ─────────
  getRequests(): Observable<Request[]> {
    return this.http.get<Request[]>(`${this.api}/requests`, this.headers);
  }

  updateRequestStatus(
    type: 'booking' | 'event' | 'b2b',
    id: number,
    status: 'CONFIRMED' | 'CANCELLED'
  ): Observable<Request> {
    return this.http.put<Request>(
      `${this.api}/requests/${type}/${id}/status`,
      { status },
      this.headers
    );
  }

  // ── Helpers ───────────────────────────────────────────────────────────────
  isAdmin(): boolean {
    return localStorage.getItem('role') === 'ADMIN';
  }

  logout(): void {
    localStorage.clear();
  }
}