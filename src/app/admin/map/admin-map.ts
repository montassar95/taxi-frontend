import {
  Component, OnInit, OnDestroy,
  signal, computed, ChangeDetectorRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AdminService } from '../services/admin.service';
  
import { Subscription } from 'rxjs';
import * as L from 'leaflet';
import { LocationDTO, LocationWsService } from '../../services/location-ws.service';

interface LiveDriver {
  id: number;
  name: string;
  available: boolean;
  lat: number;
  lng: number;
  speed: number;
  plate: string;
  model?: string;
  phone?: string;
  rating?: number;
  trips?: number;
}

const TUNIS: [number, number] = [36.8065, 10.1815];

@Component({
  selector: 'app-admin-map',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './admin-map.html',
  styleUrls: ['./admin-map.scss']
})
export class AdminMapComponent implements OnInit, OnDestroy {

  drivers   = signal<LiveDriver[]>([]);
  selected  = signal<LiveDriver | null>(null);
  adminName = localStorage.getItem('adminName') || 'Admin';
  wsConnected = signal(false);
  currentTile = signal<'osm' | 'satellite'>('osm');

  private map!: L.Map;
  private markerMap: globalThis.Map<number, L.Marker> = new globalThis.Map();
  private tileLayer!: L.TileLayer;
  private wsSub!: Subscription;

  private tiles = {
    osm: {
      url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution: '© OpenStreetMap contributors'
    },
    satellite: {
      url: 'https://tiles.stadiamaps.com/tiles/alidade_satellite/{z}/{x}/{y}{r}.jpg',
      attribution: '© Stadia Maps'
    }
  };

  availableCount = computed(() => this.drivers().filter(d => d.available).length);
  busyCount      = computed(() => this.drivers().filter(d => !d.available).length);

  constructor(
    private adminService: AdminService,
    private locationWs: LocationWsService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.initMap();
    this.fixLeafletIcons();

    // ← seule source de données : WebSocket
    this.wsSub = this.locationWs.locations$().subscribe({
      next: (dto: LocationDTO) => {
        this.wsConnected.set(true);
        this.updateDriverFromWs(dto);
        this.cdr.detectChanges();
      },
      error: () => {
        this.wsConnected.set(false);
        this.cdr.detectChanges();
      }
    });
  }

  ngOnDestroy(): void {
    this.wsSub?.unsubscribe();
    this.map?.remove();
  }

  private initMap(): void {
    setTimeout(() => {
      this.map = L.map('admin-map', {
        center: TUNIS, zoom: 13,
        zoomControl: false, attributionControl: false,
      });

      this.tileLayer = L.tileLayer(this.tiles.osm.url, {
        maxZoom: 19, attribution: this.tiles.osm.attribution
      }).addTo(this.map);

      L.control.attribution({ prefix: '© OpenStreetMap contributors' }).addTo(this.map);
    }, 100);
  }

  private fixLeafletIcons(): void {
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
      iconUrl:       'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
      shadowUrl:     'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
    });
  }

  private updateDriverFromWs(dto: LocationDTO): void {
    const current = this.drivers();
    const exists  = current.find(d => d.id === +dto.driverId);
    let updated: LiveDriver[];

    if (exists) {
      updated = current.map(d =>
        d.id === +dto.driverId
          ? {
              ...d,
              lat:       dto.lat,
              lng:       dto.lng,
              speed:     dto.speed    ?? d.speed,
              available: dto.status === 'DISPONIBLE',
              rating:    dto.rating   ?? d.rating,
              trips:     dto.trips    ?? d.trips,
            }
          : d
      );
    } else {
      const newDriver: LiveDriver = {
        id:        +dto.driverId,
        name:      dto.name      ?? 'Inconnu',
        available: dto.status === 'DISPONIBLE',
        lat:       dto.lat,
        lng:       dto.lng,
        speed:     dto.speed     ?? 0,
        plate:     dto.plate     ?? '—',
        model:     dto.model     ?? '—',
        phone:     dto.phone     ?? '—',
        rating:    dto.rating    ?? 0,
        trips:     dto.trips     ?? 0,
      };
      updated = [...current, newDriver];
    }

    this.drivers.set(updated);
    this.renderMarkers();

    if (this.selected()?.id === +dto.driverId) {
      const sel = updated.find(d => d.id === +dto.driverId);
      if (sel) this.selected.set(sel);
    }
  }

  private driverIcon(d: LiveDriver): L.DivIcon {
    const color = d.available ? '#4ade80' : '#f5a623';
    const initials = (d.name ?? 'XX').split(' ').map((n: string) => n[0]).join('').slice(0, 2);
    const pulse = d.available
      ? `<div style="position:absolute;top:-5px;left:-5px;width:54px;height:54px;
           border-radius:50%;background:${color};opacity:.2;
           animation:rpl 2s linear infinite"></div>` : '';

    return L.divIcon({
      className: '',
      iconSize:   [44, 52],
      iconAnchor: [22, 52],
      html: `
        <style>@keyframes rpl{0%{transform:scale(.6);opacity:.4}100%{transform:scale(1.5);opacity:0}}</style>
        <div style="position:relative;width:44px;height:52px;cursor:pointer">
          ${pulse}
          <div style="position:absolute;top:0;left:0;width:44px;height:44px;
            background:#0d1120;border:2.5px solid ${color};
            border-radius:50% 50% 50% 0;transform:rotate(-45deg);
            box-shadow:0 4px 16px rgba(0,0,0,.5)">
          </div>
          <div style="position:absolute;top:7px;left:7px;width:30px;height:30px;
            border-radius:50%;display:flex;align-items:center;justify-content:center;
            font-size:.75rem;font-weight:800;color:${color};background:${color}22">
            ${initials}
          </div>
        </div>
      `,
    });
  }

  private renderMarkers(): void {
    if (!this.map) return;
    const existing = new Set(this.markerMap.keys());

    this.drivers().forEach(d => {
      if (this.markerMap.has(d.id)) {
        this.markerMap.get(d.id)!.setLatLng([d.lat, d.lng]);
        this.markerMap.get(d.id)!.setIcon(this.driverIcon(d));
        existing.delete(d.id);
      } else {
        const m = L.marker([d.lat, d.lng], { icon: this.driverIcon(d) })
          .addTo(this.map)
          .on('click', () => { this.selectDriver(d); this.cdr.detectChanges(); });
        this.markerMap.set(d.id, m);
      }
    });

    // supprime les marqueurs des chauffeurs déconnectés
    existing.forEach(id => {
      this.markerMap.get(id)?.remove();
      this.markerMap.delete(id);
    });
  }

  selectDriver(d: LiveDriver): void {
    this.selected.set(d);
    this.map?.flyTo([d.lat, d.lng], 15, { duration: 1.2 });
  }

  centerMap(): void { this.map?.flyTo(TUNIS, 13, { duration: 1.2 }); }

  switchTile(): void {
    const next = this.currentTile() === 'osm' ? 'satellite' : 'osm';
    this.currentTile.set(next);
    this.map.removeLayer(this.tileLayer);
    this.tileLayer = L.tileLayer(this.tiles[next].url, {
      maxZoom: 19, attribution: this.tiles[next].attribution
    }).addTo(this.map);
    this.markerMap.forEach(m => m.addTo(this.map));
  }

  zoomIn()  { this.map?.zoomIn();  }
  zoomOut() { this.map?.zoomOut(); }

  logout(): void {
    localStorage.clear();
    window.location.href = '/admin/login';
  }
}