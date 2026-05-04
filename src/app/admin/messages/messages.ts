import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { NgFor, NgIf, NgClass, DatePipe, SlicePipe } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ContactService, ContactResponse, StatutMessage } from '../../services/contact.service';

@Component({
  selector: 'app-messages',
  standalone: true,
  imports: [NgFor, NgIf, NgClass, DatePipe, SlicePipe, RouterLink, RouterLinkActive],
  templateUrl: './messages.html',
  styleUrls: ['./messages.scss'],
})
export class MessagesComponent implements OnInit {

  private contactService = inject(ContactService);

  // ── State ──────────────────────────────────────────────────────────────
  messages     = signal<ContactResponse[]>([]);
  selected     = signal<ContactResponse | null>(null);
  loading      = signal(false);
  error        = signal('');
  activeFilter = signal<StatutMessage | 'URGENT' | null>(null);
  nonLus       = signal(0);

  adminName = 'Admin';

  // ── Computed ────────────────────────────────────────────────────────────
  filtered = computed(() => {
    const filter = this.activeFilter();
    if (filter === 'URGENT') return this.messages().filter(m => m.urgent);
    if (filter)              return this.messages().filter(m => m.statut === filter);
    return this.messages();
  });

  // ── Filters config ──────────────────────────────────────────────────────
  readonly filters: Array<{ key: StatutMessage | 'URGENT' | null; label: string; cls: string }> = [
    { key: null,      label: 'Tous',     cls: '' },
    { key: 'NON_LU',  label: 'Non lus',  cls: 'f-red'    },
    { key: 'LU',      label: 'Lus',      cls: 'f-blue'   },
    { key: 'TRAITE',  label: 'Traités',  cls: 'f-green'  },
    { key: 'ARCHIVE', label: 'Archivés', cls: 'f-purple' },
    { key: 'URGENT',  label: 'Urgents',  cls: 'f-gold'   },
  ];

  // ── Lifecycle ───────────────────────────────────────────────────────────
  ngOnInit() { this.load(); }

  // ── Data ────────────────────────────────────────────────────────────────
  load(): void {
    this.loading.set(true);
    this.error.set('');

    this.contactService.getAll().subscribe({
      next: data => {
        this.messages.set(data);
        this.nonLus.set(data.filter(m => m.statut === 'NON_LU').length);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Impossible de charger les messages.');
        this.loading.set(false);
      },
    });
  }

  // ── Actions ─────────────────────────────────────────────────────────────
  setFilter(key: StatutMessage | 'URGENT' | null): void {
    this.activeFilter.set(key);
    this.selected.set(null);
  }

  select(m: ContactResponse): void {
    this.selected.set(m);
    if (m.statut !== 'NON_LU') return;

    this.contactService.getOne(m.id).subscribe(updated => {
      this.messages.update(list => list.map(msg => msg.id === updated.id ? updated : msg));
      this.selected.set(updated);
      this.nonLus.update(n => Math.max(0, n - 1));
    });
  }

  changeStatut(statut: StatutMessage): void {
    const id = this.selected()?.id;
    if (!id) return;

    this.contactService.updateStatut(id, statut).subscribe(updated => {
      this.messages.update(list => list.map(m => m.id === updated.id ? updated : m));
      this.selected.set(updated);
      this.nonLus.set(this.messages().filter(m => m.statut === 'NON_LU').length);
    });
  }

  deleteMsg(): void {
    const id = this.selected()?.id;
    if (!id || !confirm('Supprimer ce message définitivement ?')) return;

    this.contactService.delete(id).subscribe(() => {
      this.messages.update(list => list.filter(m => m.id !== id));
      this.selected.set(null);
      this.nonLus.set(this.messages().filter(m => m.statut === 'NON_LU').length);
    });
  }

  logout(): void {
    // implémenter la déconnexion
  }

  // ── Helpers ─────────────────────────────────────────────────────────────
  initials(m: ContactResponse): string {
    return (m.prenom?.[0] ?? '') + (m.nom?.[0] ?? '');
  }

  countBy(key: StatutMessage | 'URGENT' | null): number {
    if (key === 'URGENT') return this.messages().filter(m => m.urgent).length;
    if (key === null)     return this.messages().length;
    return this.messages().filter(m => m.statut === key).length;
  }

  sujetLabel(sujet: string): string {
    const map: Record<string, string> = {
      reservation: '🚕 Réservation',
      tarif:       '💰 Demande de tarif',
      reclamation: '⚠️ Réclamation',
      partenariat: '🤝 Partenariat',
      autre:       '📌 Autre',
    };
    return map[sujet] ?? sujet;
  }

  statutLabel(s: StatutMessage): string {
    const map: Record<StatutMessage, string> = {
      NON_LU:  'Non lu',
      LU:      'Lu',
      TRAITE:  'Traité',
      ARCHIVE: 'Archivé',
    };
    return map[s];
  }

  statutClass(s: StatutMessage): string {
    const map: Record<StatutMessage, string> = {
      NON_LU:  's-red',
      LU:      's-blue',
      TRAITE:  's-green',
      ARCHIVE: 's-purple',
    };
    return map[s];
  }
}