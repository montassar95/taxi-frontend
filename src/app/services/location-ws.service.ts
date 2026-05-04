import { Injectable, OnDestroy } from '@angular/core';
import { RxStomp } from '@stomp/rx-stomp';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import SockJS from 'sockjs-client';          // ← import SockJS

export interface LocationDTO {
  driverId: string;
  name:     string;
  plate:    string;
  model:    string;
  status:   'DISPONIBLE' | 'EN_COURSE' | 'Hors ligne';
  lat:      number;
  lng:      number;
  speed:    number;
  rating:   number;
  trips:    number;
  phone:    string;
}

@Injectable({ providedIn: 'root' })
export class LocationWsService implements OnDestroy {
  private stomp = new RxStomp();

  constructor() {
    this.stomp.configure({
      // ← webSocketFactory au lieu de brokerURL
      webSocketFactory: () => new SockJS('https://taxi-backend-1-pnbu.onrender.com/ws'),
      reconnectDelay: 5000,
      debug: (msg) => console.log('[STOMP]', msg),
    });
    this.stomp.activate();
  }

  locations$(): Observable<LocationDTO> {
    return this.stomp
      .watch('/topic/locations')
      .pipe(map(msg => JSON.parse(msg.body) as LocationDTO));
  }

  ngOnDestroy() { this.stomp.deactivate(); }
}