import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export type StatutMessage = 'NON_LU' | 'LU' | 'TRAITE' | 'ARCHIVE';

export interface ContactRequest {
  nom:        string;
  prenom:     string;
  email:      string;
  telephone:  string;
  sujet:      string;
  message:    string;
  urgent:     boolean;
}

export interface ContactResponse {
  id:         number;
  nom:        string;
  prenom:     string;
  email:      string;
  telephone:  string;
  sujet:      string;
  message:    string;
  urgent:     boolean;
  statut:     StatutMessage;
  createdAt:  string;
}

@Injectable({ providedIn: 'root' })
export class ContactService {

  private http = inject(HttpClient);
  private base = 'https://taxi-backend-1-pnbu.onrender.com/api/contact';

  /* ── Helpers token ── */
  private authHeaders(): HttpHeaders {
    const token = localStorage.getItem('token') ?? '';
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  /* ════════════════════════════════
     PUBLIC
  ════════════════════════════════ */

  /** Envoi du formulaire de contact (public) */
  send(payload: ContactRequest): Observable<ContactResponse> {
    return this.http.post<ContactResponse>(this.base, payload);
  }

  /* ════════════════════════════════
     ADMIN
  ════════════════════════════════ */

  /** Tous les messages, triés du plus récent */
  getAll(): Observable<ContactResponse[]> {
    return this.http.get<ContactResponse[]>(
      `${this.base}/admin`,
      { headers: this.authHeaders() }
    );
  }

  /** Filtrer par statut */
  getByStatut(statut: StatutMessage): Observable<ContactResponse[]> {
    return this.http.get<ContactResponse[]>(
      `${this.base}/admin/statut/${statut}`,
      { headers: this.authHeaders() }
    );
  }

  /** Un seul message (le marque LU automatiquement) */
  getOne(id: number): Observable<ContactResponse> {
    return this.http.get<ContactResponse>(
      `${this.base}/admin/${id}`,
      { headers: this.authHeaders() }
    );
  }

  /** Changer le statut */
  updateStatut(id: number, statut: StatutMessage): Observable<ContactResponse> {
    return this.http.patch<ContactResponse>(
      `${this.base}/admin/${id}/statut`,
      { statut },
      { headers: this.authHeaders() }
    );
  }

  /** Supprimer */
  delete(id: number): Observable<void> {
    return this.http.delete<void>(
      `${this.base}/admin/${id}`,
      { headers: this.authHeaders() }
    );
  }

  /** Compteur messages non lus */
  countNonLus(): Observable<{ count: number }> {
    return this.http.get<{ count: number }>(
      `${this.base}/admin/count/non-lus`,
      { headers: this.authHeaders() }
    );
  }
}