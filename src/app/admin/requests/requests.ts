import { Component, OnInit, signal, computed } from '@angular/core';
import { AdminService, Request } from '../services/admin.service';
import { CommonModule, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-requests',
    standalone: true,
  imports: [CommonModule, FormsModule,RouterLink, NgIf],
  templateUrl: './requests.html',
  styleUrls: ['./requests.scss']


  
})
export class RequestsComponent implements OnInit {

  loading       = signal(false);
  actionLoading = signal(false);

  activeTab    = signal<'all' | 'booking' | 'event' | 'b2b'>('all');
  activeStatus = signal<'all' | 'PENDING' | 'CONFIRMED' | 'CANCELLED'>('all');

  selected = signal<Request | null>(null);

  private requests = signal<Request[]>([]);

  adminName = localStorage.getItem('username') ?? 'Admin';

  constructor(private adminService: AdminService) {}

  ngOnInit(): void { this.load(); }

  // ── Load ───────────────────────────────────────────────────────────────────
  load(): void {
    this.loading.set(true);
    this.adminService.getRequests().subscribe({
      next:  data => { this.requests.set(data); this.loading.set(false); },
      error: ()   => this.loading.set(false),
    });
  }

  // ── Computed ───────────────────────────────────────────────────────────────
  filtered = computed(() =>
    this.requests().filter(r =>
      (this.activeTab()    === 'all' || r.type   === this.activeTab()) &&
      (this.activeStatus() === 'all' || r.status === this.activeStatus())
    )
  );

  counts = computed(() => {
    const all = this.requests();
    return {
      all:     all.length,
      pending: all.filter(r => r.status === 'PENDING').length,
      booking: all.filter(r => r.type   === 'booking').length,
      event:   all.filter(r => r.type   === 'event').length,
      b2b:     all.filter(r => r.type   === 'b2b').length,
    };
  });

  // ── Actions ────────────────────────────────────────────────────────────────
  confirm(req: Request): void { this.updateStatus(req, 'CONFIRMED'); }
  cancel(req: Request):  void { this.updateStatus(req, 'CANCELLED'); }

  private updateStatus(req: Request, status: 'CONFIRMED' | 'CANCELLED'): void {
    this.actionLoading.set(true);
    this.adminService.updateRequestStatus(req.type, req.id, status).subscribe({
      next: updated => {
        this.requests.update(list =>
          list.map(r => r.id === updated.id && r.type === updated.type ? updated : r)
        );
        if (this.selected()?.id === updated.id) this.selected.set(updated);
        this.actionLoading.set(false);
      },
      error: () => this.actionLoading.set(false),
    });
  }

  // ── UI Helpers ─────────────────────────────────────────────────────────────
  typeLabel(type: string): string {
    return ({ booking: '🚕 Course', event: '🎉 Événement', b2b: '🏢 Entreprise' } as any)[type] ?? type;
  }

  statusLabel(status: string): string {
    return ({ PENDING: 'En attente', CONFIRMED: 'Confirmé', CANCELLED: 'Annulé' } as any)[status] ?? status;
  }

  statusClass(status: string): Record<string, boolean> {
    return { pending: status === 'PENDING', confirmed: status === 'CONFIRMED', cancelled: status === 'CANCELLED' };
  }

  open(req: Request):  void { this.selected.set(req); }
  close():             void { this.selected.set(null); }

  logout(): void { this.adminService.logout(); window.location.href = '/login'; }
}