import { Component, computed, inject, signal, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgClass } from '@angular/common';
import { BookingService } from '../../services/booking';
import { TranslationService } from '../../i18n/translation.service';

type TripType    = 'aller' | 'retour' | 'entreprise';
type VehicleType = 'standard' | 'premium' | 'aeroport';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [FormsModule, NgFor, NgClass],
  template: `
    <section class="hero">

      <div class="slides">
        <div class="slide"
             *ngFor="let img of slides; let i = index"
             [ngClass]="{ active: i === activeSlide() }"
             [style.backgroundImage]="'url(' + img + ')'">
        </div>
      </div>
      <div class="hero-overlay"></div>
      <div class="bg-glow"></div>
      <div class="bg-glow2"></div>

      <div class="container">

        <!-- TOP BAR -->
        <div class="top-bar">
          <div class="rank-badge">
            <span class="rank-dot"></span>
            {{ t()('hero.badge.rank') }}
          </div>
          <div class="divider-v"></div>
          <div class="live-pill">
            <span class="live-dot"></span>
            {{ availableTaxis }} {{ t()('hero.badge.live') }}
          </div>
        </div>

        <!-- ZONE HAUTE : taxi en haut sur mobile, côte à côte sur desktop -->
        <div class="top-zone">

          <!-- Taxi — order:-1 sur mobile = apparaît en premier -->
          <div class="car-zone">
            <div class="car-halo"></div>
            <div class="road-line"></div>
            <div class="car-badge speed-badge">
              <span>⚡</span> {{ t()('hero.car.speed') }}
            </div>
            <img class="car-img" src="images/taxiMain1.png" alt="Taxi NCK-TAXI" />
            <div class="car-badge rating-badge">
              <span>⭐</span> 4.9 / 5
            </div>
          </div>

          <!-- Texte -->
          <div class="hero-text">
            <div class="pretitle">{{ t()('hero.pretitle') }}</div>
            <h1>
              {{ t()('hero.title1') }}<br>
              <em class="gold">{{ t()('hero.title2') }}</em><br>
              <span class="thin">{{ t()('hero.title3') }}</span>
            </h1>
            <p class="tagline">{{ t()('hero.tagline') }}</p>

            <div class="cta-row">
              <button class="btn-primary" (click)="scrollToForm()">
                {{ t()('hero.cta.book') }}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
              <a href="https://wa.me/21653437477" target="_blank" class="btn-whatsapp">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.098.543 4.072 1.497 5.788L0 24l6.395-1.679A11.938 11.938 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.782 9.782 0 01-5.029-1.39l-.361-.214-3.737.98.998-3.648-.235-.374A9.786 9.786 0 012.182 12C2.182 6.589 6.589 2.182 12 2.182S21.818 6.589 21.818 12 17.411 21.818 12 21.818z"/>
                </svg>
                {{ t()('hero.cta.whatsapp') }}
              </a>
              <a href="#enterprise" class="btn-ghost">
                {{ t()('hero.cta.enterprise') }}
              </a>
            </div>

            <div class="hero-nav-links">
              <a href="#services"   class="nav-link">{{ t()('hero.nav.services')   }}</a>
              <span class="nav-sep">·</span>
              <a href="#enterprise" class="nav-link">{{ t()('hero.nav.enterprise') }}</a>
              <span class="nav-sep">·</span>
              <a href="#pricing"    class="nav-link">{{ t()('hero.nav.pricing')    }}</a>
            </div>
          </div>

        </div>

        <!-- FORMULAIRE -->
        <div class="bottom-zone" id="booking-form">
          <div class="booking-card">

            <div class="card-header">
              <div class="card-header-left">
                <div class="card-title">{{ t()('form.title') }}</div>
                <div class="card-subtitle">{{ t()('form.subtitle') }}</div>
              </div>
              <div class="tabs-wrap">
                <div class="tabs">
                  <button class="tab"
                    [ngClass]="{ active: tripType() === tab.value }"
                    *ngFor="let tab of tripTabs()"
                    (click)="tripType.set(tab.value)">
                    {{ tab.label }}
                  </button>
                </div>
              </div>
              <div class="taxi-counter">
                <div class="tc-dot"></div>
                <span class="tc-text">{{ availableTaxis }} {{ t()('form.counter') }}</span>
              </div>
            </div>

            <div class="form-row">
              <div class="field f-pickup">
                <div class="field-label">{{ t()('form.label.pickup') }}</div>
                <div class="field-inner">
                  <svg class="field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="10" r="3"/>
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                  </svg>
                  <input type="text" [placeholder]="t()('form.pickup')"
                         [(ngModel)]="pickup"
                         (ngModelChange)="bookingService.updateBooking({ pickup: $event })" />
                </div>
              </div>

              <div class="field f-dropoff">
                <div class="field-label">{{ t()('form.label.dropoff') }}</div>
                <div class="field-inner">
                  <svg class="field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                  </svg>
                  <input type="text" [placeholder]="t()('form.dropoff')"
                         [(ngModel)]="dropoff"
                         (ngModelChange)="bookingService.updateBooking({ dropoff: $event })" />
                </div>
              </div>

              <div class="field f-date">
                <div class="field-label">{{ t()('form.label.date') }}</div>
                <div class="field-inner">
                  <svg class="field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="4" width="18" height="18" rx="2"/>
                    <line x1="16" y1="2" x2="16" y2="6"/>
                    <line x1="8" y1="2" x2="8" y2="6"/>
                    <line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                  <input type="date" [(ngModel)]="date"
                         (ngModelChange)="bookingService.updateBooking({ date: $event })" />
                </div>
              </div>

              <div class="field f-time">
                <div class="field-label">{{ t()('form.label.time') }}</div>
                <div class="field-inner">
                  <svg class="field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                  <input type="time" [(ngModel)]="time" />
                </div>
              </div>

              <div class="field f-vehicle">
                <div class="field-label">{{ t()('form.label.vehicle') }}</div>
                <div class="vehicle-row">
                  <div class="vehicle-btn"
                    [ngClass]="{ active: vehicle() === v.value }"
                    *ngFor="let v of vehicles()"
                    (click)="vehicle.set(v.value)">
                    <span class="vehicle-icon">{{ v.icon }}</span>
                    {{ v.label }}
                  </div>
                </div>
              </div>

              <div class="field f-submit">
                <div class="field-label">&nbsp;</div>
                <button class="btn-submit" (click)="submit()">
                  {{ t()('form.submit') }}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
              </div>
            </div>

            <div class="card-note">{{ t()('form.note') }}</div>
          </div>
        </div>

        <!-- STATS + DOTS -->
        <div class="bottom-bar">
          <div class="stats-scroll-wrap">
            <div class="stats-bar">
              <div class="stat" *ngFor="let s of stats()">
                <div class="stat-val">{{ s.value }}<span>{{ s.suffix }}</span></div>
                <div class="stat-lbl">{{ s.label }}</div>
              </div>
            </div>
          </div>
          <div class="slide-dots">
            <button class="dot-btn"
              [ngClass]="{ active: i === activeSlide() }"
              *ngFor="let s of slides; let i = index"
              (click)="activeSlide.set(i)">
            </button>
          </div>
        </div>

      </div>
    </section>
  `,
  styles: [`
    :host {
      --accent:      #f5a623;
      --accent-dim:  rgba(245,166,35,.15);
      --accent-glow: rgba(245,166,35,.35);
      --green:       #4ade80;
      --green-dim:   rgba(74,222,128,.1);
    }

    /* ══════════════════════════════
       HERO — MOBILE FIRST
    ══════════════════════════════ */
    .hero {
      min-height: 100vh;
      min-height: 100dvh;
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      background: #060d1a;
      /* ✅ overflow-x seulement — pas hidden en Y */
      overflow-x: clip;
      overflow-y: visible;
      padding: 5.5rem 1rem 2rem;
      box-sizing: border-box;
      width: 100%;
    }

    /* ── Slides ── */
    .slides {
      position: absolute;
      top: 0; left: 0;
      width: 100%; height: 100%;
      z-index: 0;
    }
    .slide {
      position: absolute;
      top: 0; left: 0;
      width: 100%; height: 100%;
      background-size: cover;
      background-position: center center;
      background-repeat: no-repeat;
      opacity: 0;
      transition: opacity 1.6s ease;
      animation: kenburns 12s ease-in-out infinite alternate;
    }
    .slide.active { opacity: 1; }
    @keyframes kenburns {
      from { transform: scale(1);    background-position: 50% 50%; }
      to   { transform: scale(1.05); background-position: 54% 46%; }
    }

    /* Overlay : gradient vertical sur mobile pour lisibilité texte bas */
    .hero-overlay {
      position: absolute; top: 0; left: 0;
      width: 100%; height: 100%;
      z-index: 1;
      background:
        linear-gradient(180deg,
          rgba(6,13,26,.6)  0%,
          rgba(6,13,26,.45) 35%,
          rgba(6,13,26,.82) 100%
        );
    }

    .bg-glow {
      position: absolute; top: -150px; right: -80px; z-index: 1;
      width: 500px; height: 500px; border-radius: 50%;
      background: radial-gradient(circle, rgba(245,166,35,.12) 0%, transparent 66%);
      pointer-events: none;
    }
    .bg-glow2 {
      position: absolute; bottom: -80px; left: -80px; z-index: 1;
      width: 350px; height: 350px; border-radius: 50%;
      background: radial-gradient(circle, rgba(23,70,146,.28) 0%, transparent 70%);
      pointer-events: none;
    }

    /* ── Container ── */
    .container {
      width: 100%;
      max-width: 1280px;
      margin: 0 auto;
      position: relative;
      z-index: 2;
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
      box-sizing: border-box;
    }

    /* ══════════════════════════════
       TOP BAR
    ══════════════════════════════ */
    .top-bar {
      display: flex; align-items: center;
      gap: .65rem; flex-wrap: wrap;
    }
    .rank-badge {
      display: inline-flex; align-items: center; gap: .45rem;
      background: var(--accent-dim);
      border: 1px solid rgba(245,166,35,.3);
      border-radius: 30px; padding: .3rem .85rem;
      font-size: .7rem; font-weight: 800;
      color: var(--accent); letter-spacing: .06em; text-transform: uppercase;
    }
    .rank-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); }
    .divider-v { width: 1px; height: 14px; background: rgba(255,255,255,.2); }
    .live-pill {
      display: inline-flex; align-items: center; gap: .4rem;
      background: var(--green-dim);
      border: 1px solid rgba(74,222,128,.22);
      border-radius: 30px; padding: .28rem .75rem;
      font-size: .7rem; font-weight: 700; color: var(--green);
    }
    .live-dot {
      width: 6px; height: 6px; border-radius: 50%; background: var(--green);
      animation: pulse 2s infinite;
    }
    @keyframes pulse {
      0%,100% { box-shadow: 0 0 0 0   rgba(74,222,128,.6); }
      60%      { box-shadow: 0 0 0 5px rgba(74,222,128,0);  }
    }

    /* ══════════════════════════════
       TOP ZONE — MOBILE FIRST : colonne
    ══════════════════════════════ */
    .top-zone {
      display: flex;
      flex-direction: column;
      gap: .5rem;
    }

    /* ── TAXI — mobile : en haut, compact ── */
    .car-zone {
      position: relative;
      width: 100%;
      height: 170px;          /* compact sur mobile */
      display: flex;
      align-items: flex-end;
      justify-content: center;
      flex-shrink: 0;
    }
    .car-halo {
      position: absolute; bottom: 4px; left: 50%;
      transform: translateX(-50%);
      width: 65%; height: 32px;
      background: radial-gradient(ellipse, rgba(245,166,35,.4) 0%, transparent 70%);
      filter: blur(10px); border-radius: 50%;
    }
    .road-line {
      position: absolute; bottom: 8px; left: 8%; right: 8%; height: 1px;
      background: linear-gradient(90deg,
        transparent, rgba(245,166,35,.65) 50%, transparent);
    }
    .car-img {
      position: absolute;
      bottom: 8px;
      left: 50%;
      transform: translateX(-50%);
      /* ✅ Clé : width en % du container, jamais > largeur écran */
      width: 82%;
      max-width: 300px;
      height: auto;
      object-fit: contain;
      filter: drop-shadow(0 12px 30px rgba(0,0,0,.65));
      animation: float 4.5s ease-in-out infinite;
    }
    @keyframes float {
      0%,100% { transform: translateX(-50%) translateY(0);     }
      50%      { transform: translateX(-50%) translateY(-10px); }
    }

    /* Badges — cachés sur mobile */
    .car-badge {
      position: absolute;
      display: inline-flex; align-items: center; gap: .35rem;
      border-radius: 20px; padding: .32rem .75rem;
      font-size: .7rem; font-weight: 700;
      animation: badge-float 3.5s ease-in-out infinite; z-index: 3;
      display: none;   /* caché par défaut mobile */
    }
    @keyframes badge-float {
      0%,100% { transform: translateY(0); } 50% { transform: translateY(-7px); }
    }
    .speed-badge  { background: var(--accent-dim); border: 1px solid rgba(245,166,35,.32); color: var(--accent); }
    .rating-badge { background: var(--green-dim);  border: 1px solid rgba(74,222,128,.28);  color: var(--green); animation-delay: 1.8s; }

    /* ── Texte ── */
    .hero-text { width: 100%; }
    .pretitle {
      font-size: .7rem; font-weight: 700;
      letter-spacing: .12em; text-transform: uppercase;
      color: rgba(255,255,255,.35); margin-bottom: .6rem;
    }
    h1 {
      font-size: clamp(1.65rem, 7vw, 3.4rem);
      font-weight: 900; color: #fff;
      line-height: 1.1; margin-bottom: .85rem;
    }
    em.gold  { font-style: normal; color: var(--accent); }
    .thin    { font-weight: 300; color: rgba(255,255,255,.6); }
    .tagline {
      color: rgba(255,255,255,.5);
      font-size: .88rem; line-height: 1.7;
      margin-bottom: 1.25rem;
    }

    /* CTA — colonne sur mobile */
    .cta-row {
      display: flex; flex-direction: column;
      gap: .6rem; margin-bottom: 1rem;
    }
    .btn-primary {
      display: flex; align-items: center; justify-content: center; gap: .55rem;
      padding: .88rem 1.5rem; background: var(--accent); color: #fff;
      border-radius: 12px; font-weight: 800; font-size: .92rem;
      border: none; cursor: pointer; text-decoration: none;
      transition: all .25s; width: 100%;
      box-shadow: 0 5px 18px var(--accent-glow);
      -webkit-tap-highlight-color: transparent;
    }
    .btn-primary svg { width: 16px; height: 16px; flex-shrink: 0; }
    .btn-whatsapp {
      display: flex; align-items: center; justify-content: center; gap: .5rem;
      padding: .88rem 1.5rem; width: 100%;
      background: rgba(37,211,102,.12);
      border: 1px solid rgba(37,211,102,.3);
      color: #25d366; border-radius: 12px;
      font-weight: 700; font-size: .92rem;
      text-decoration: none; transition: all .25s;
      -webkit-tap-highlight-color: transparent;
    }
    .btn-ghost {
      display: flex; align-items: center; justify-content: center; gap: .5rem;
      padding: .88rem 1.5rem; width: 100%;
      background: rgba(255,255,255,.06);
      border: 1px solid rgba(255,255,255,.1);
      color: rgba(255,255,255,.65); border-radius: 12px;
      font-weight: 700; font-size: .88rem;
      text-decoration: none; transition: all .25s;
      -webkit-tap-highlight-color: transparent;
    }

    .hero-nav-links {
      display: flex; align-items: center;
      gap: .45rem; flex-wrap: wrap;
    }
    .nav-link {
      font-size: .78rem; color: rgba(255,255,255,.35);
      text-decoration: none; font-weight: 500; transition: color .2s;
    }
    .nav-link:hover { color: var(--accent); }
    .nav-sep { color: rgba(255,255,255,.2); font-size: .65rem; }

    /* ══════════════════════════════
       BOOKING CARD
    ══════════════════════════════ */
    .bottom-zone { display: flex; justify-content: center; }
    .booking-card {
      width: 100%;
      /* ✅ fond opaque sur mobile — pas de backdropfilter coûteux */
      background: rgba(6,13,26,.92);
      border: 1px solid rgba(255,255,255,.1);
      border-radius: 18px;
      padding: 1rem;
      box-shadow: 0 20px 60px rgba(0,0,0,.4);
    }

    .card-header {
      display: flex; flex-direction: column;
      align-items: flex-start; gap: .75rem;
      margin-bottom: 1rem;
    }
    .card-title    { font-size: .95rem; font-weight: 800; color: #fff; }
    .card-subtitle { font-size: .7rem; color: rgba(255,255,255,.32); margin-top: .12rem; }

    /* Tabs */
    .tabs-wrap {
      width: 100%; overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
    }
    .tabs-wrap::-webkit-scrollbar { display: none; }
    .tabs {
      display: flex; gap: 2px;
      background: rgba(255,255,255,.05);
      border-radius: 10px; padding: 3px;
      white-space: nowrap; width: max-content;
    }
    .tab {
      padding: .42rem 1rem; border-radius: 8px;
      font-size: .76rem; font-weight: 700;
      color: rgba(255,255,255,.38);
      cursor: pointer; border: none; background: none;
      transition: all .2s;
      -webkit-tap-highlight-color: transparent;
    }
    .tab.active { background: var(--accent); color: #fff; }

    .taxi-counter {
      display: flex; align-items: center; gap: .45rem;
      background: var(--green-dim);
      border: 1px solid rgba(74,222,128,.22);
      border-radius: 20px; padding: .28rem .75rem;
    }
    .tc-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--green); animation: pulse 2s infinite; }
    .tc-text { font-size: .7rem; font-weight: 700; color: var(--green); }

    /* Form — 1 colonne sur mobile */
    .form-row {
      display: flex;
      flex-direction: column;
      gap: .6rem;
    }

    .field { display: flex; flex-direction: column; gap: .3rem; }
    .field-label {
      font-size: .65rem; font-weight: 700;
      letter-spacing: .06em; text-transform: uppercase;
      color: rgba(255,255,255,.32);
    }
    .field-inner {
      display: flex; align-items: center; gap: .45rem;
      background: rgba(255,255,255,.07);
      border: 1px solid rgba(255,255,255,.1);
      border-radius: 11px; padding: .75rem .9rem;
      transition: border-color .2s;
    }
    .field-inner:focus-within { border-color: rgba(245,166,35,.5); }
    .field-icon {
      width: 14px; height: 14px; flex-shrink: 0;
      stroke: rgba(255,255,255,.28);
    }
    .field-inner input {
      background: none; border: none; outline: none;
      flex: 1; color: #fff; min-width: 0; width: 100%;
      /* ✅ 16px évite le zoom auto sur Samsung/iOS */
      font-size: 16px;
      -webkit-appearance: none;
    }
    .field-inner input::placeholder { color: rgba(255,255,255,.2); }
    .field-inner input::-webkit-calendar-picker-indicator {
      filter: invert(.5); cursor: pointer;
    }

    /* Véhicule — 3 colonnes même sur mobile */
    .vehicle-row {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: .4rem;
    }
    .vehicle-btn {
      padding: .55rem .2rem;
      border-radius: 9px;
      border: 1px solid rgba(255,255,255,.1);
      background: rgba(255,255,255,.05);
      color: rgba(255,255,255,.42);
      font-size: .68rem; font-weight: 700;
      text-align: center; cursor: pointer;
      transition: all .2s;
      -webkit-tap-highlight-color: transparent;
    }
    .vehicle-btn.active {
      border-color: rgba(245,166,35,.55);
      background: var(--accent-dim); color: var(--accent);
    }
    .vehicle-icon { font-size: 1rem; display: block; margin-bottom: .12rem; }

    /* Submit */
    .btn-submit {
      width: 100%; padding: .85rem;
      background: linear-gradient(135deg, #f5a623, #e07b1a);
      color: #fff; border: none; border-radius: 11px;
      font-size: .92rem; font-weight: 800; cursor: pointer;
      display: flex; align-items: center; justify-content: center; gap: .5rem;
      box-shadow: 0 6px 20px var(--accent-glow);
      transition: all .25s;
      -webkit-tap-highlight-color: transparent;
      min-height: 50px;
    }
    .btn-submit svg { width: 16px; height: 16px; flex-shrink: 0; }

    .card-note {
      text-align: center; font-size: .65rem;
      color: rgba(255,255,255,.18); margin-top: .85rem;
    }

    /* ══════════════════════════════
       STATS — scroll horizontal
    ══════════════════════════════ */
    .bottom-bar {
      display: flex; flex-direction: column;
      gap: .75rem; align-items: flex-start;
    }
    .stats-scroll-wrap {
      width: 100%; overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
    }
    .stats-scroll-wrap::-webkit-scrollbar { display: none; }
    .stats-bar {
      display: flex;
      border: 1px solid rgba(255,255,255,.07);
      border-radius: 12px; overflow: hidden;
      background: rgba(255,255,255,.025);
      width: max-content; min-width: 100%;
    }
    .stat {
      padding: .75rem 1.1rem;
      border-right: 1px solid rgba(255,255,255,.07);
      text-align: center; flex-shrink: 0;
    }
    .stat:last-child { border-right: none; }
    .stat-val {
      font-size: 1.25rem; font-weight: 900; color: #fff; line-height: 1;
    }
    .stat-val span { color: var(--accent); }
    .stat-lbl {
      font-size: .62rem; color: rgba(255,255,255,.28);
      margin-top: .25rem; letter-spacing: .04em; white-space: nowrap;
    }

    .slide-dots { display: flex; gap: .45rem; }
    .dot-btn {
      width: 7px; height: 7px; border-radius: 3.5px;
      border: none; cursor: pointer;
      background: rgba(255,255,255,.2); transition: all .3s;
    }
    .dot-btn.active { width: 22px; background: var(--accent); }

    /* ══════════════════════════════
       TABLETTE ≥ 600px
    ══════════════════════════════ */
    @media (min-width: 600px) {
      .hero { padding: 6rem 1.5rem 2rem; }

      .car-zone  { height: 220px; }
      .car-img   { width: 75%; max-width: 380px; }

      .cta-row { flex-direction: row; flex-wrap: wrap; }
      .btn-primary, .btn-whatsapp, .btn-ghost {
        width: auto; flex: 1 1 auto;
      }

      .booking-card { padding: 1.25rem 1.5rem; border-radius: 20px; }
      .card-header  { flex-direction: row; align-items: center; flex-wrap: wrap; }

      .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: .75rem;
      }
      .f-vehicle { grid-column: 1 / 3; }
      .f-submit  { grid-column: 1 / 3; }

      .bottom-bar { flex-direction: row; align-items: center; justify-content: space-between; }
    }

    /* ══════════════════════════════
       DESKTOP ≥ 900px
    ══════════════════════════════ */
    @media (min-width: 900px) {
      .hero { padding: 7rem 2rem 2.5rem; }

      /* Grille 2 colonnes : texte gauche, taxi droite */
      .top-zone {
        display: grid;
        grid-template-columns: 1fr 1fr;
        align-items: center;
        gap: 2rem;
      }
      /* Texte à gauche, taxi à droite — ordre naturel */
      .hero-text { order: 1; }
      .car-zone  { order: 2; height: 320px; }
      .car-img   { width: min(500px, 100%); max-width: unset; }

      /* Badges visibles sur desktop */
      .car-badge      { display: inline-flex; }
      .speed-badge    { top: 24px; left: 8%; }
      .rating-badge   { top: 24px; right: 6%; }

      .cta-row { flex-direction: row; flex-wrap: nowrap; }
      .btn-primary, .btn-whatsapp, .btn-ghost { width: auto; flex: none; }

      .hero-overlay {
        background:
          linear-gradient(90deg,  rgba(6,13,26,.92) 0%, rgba(6,13,26,.5) 55%, rgba(6,13,26,.15) 100%),
          linear-gradient(180deg, rgba(6,13,26,.5)  0%, transparent 50%);
      }

      .booking-card {
        padding: 1.5rem 2rem;
        border-radius: 24px;
        background: rgba(255,255,255,.07);
        backdrop-filter: blur(24px);
        -webkit-backdrop-filter: blur(24px);
      }
      .card-header { flex-wrap: nowrap; }

      .form-row {
        grid-template-columns: 1fr 1fr 150px 130px 1fr auto;
        align-items: end;
      }
      .f-vehicle { grid-column: auto; }
      .f-submit  { grid-column: auto; }
    }

    /* ══════════════════════════════
       GRAND DESKTOP ≥ 1100px
    ══════════════════════════════ */
    @media (min-width: 1100px) {
      .car-zone { height: 360px; }
      .hero { padding: 7.5rem 2.5rem 3rem; }
    }

    /* ══════════════════════════════
       TRÈS PETIT MOBILE ≤ 380px
    ══════════════════════════════ */
    @media (max-width: 380px) {
      .hero { padding: 5rem .85rem 1.5rem; }
      .car-zone { height: 140px; }
      .car-img  { width: 88%; max-width: 260px; }
      h1 { font-size: 1.55rem; }
    }
  `],
})
export class HeroComponent implements OnDestroy {
  bookingService = inject(BookingService);
  private i18n   = inject(TranslationService);
  readonly t     = this.i18n.t;

  pickup  = '';
  dropoff = '';
  date    = '';
  time    = '';

  activeSlide    = signal(0);
  tripType       = signal<TripType>('aller');
  vehicle        = signal<VehicleType>('standard');
  availableTaxis = 12;

  slides = [
    'images/bourguiba-tunis.jpg',
    'images/aeroport_tunis_carthage_1565881501.gif',
    'images/sidi-bou-said-tunisie.jpg',
    'images/utm-1100.png',
    'images/tunis-tunisia-august-6-2023-600nw-2348399263.webp',
    'images/istockphoto-1255791156-612x612.jpg',
  ];

  tripTabs = computed(() => [
    { label: this.t()('form.tab.aller'),      value: 'aller'      as TripType },
    { label: this.t()('form.tab.retour'),     value: 'retour'     as TripType },
    { label: this.t()('form.tab.enterprise'), value: 'entreprise' as TripType },
  ]);

  vehicles = computed(() => [
    { icon: '🚗', label: this.t()('form.vehicle.std'),  value: 'standard' as VehicleType },
    { icon: '⭐', label: this.t()('form.vehicle.prem'), value: 'premium'  as VehicleType },
    { icon: '✈️', label: this.t()('form.vehicle.air'),  value: 'aeroport' as VehicleType },
  ]);

  stats = computed(() => [
    { value: '20', suffix: '+',  label: this.t()('stats.taxis')   },
    { value: '5',  suffix: 'K+', label: this.t()('stats.courses') },
    { value: '10', suffix: '+',  label: this.t()('stats.clients') },
    { value: '4.9', suffix: '★',  label: this.t()('stats.rating')  },
  ]);

  private slideTimer = setInterval(() => {
    this.activeSlide.update(i => (i + 1) % this.slides.length);
  }, 4000);

  ngOnDestroy() { clearInterval(this.slideTimer); }

  scrollToForm() {
    document.getElementById('booking-form')
      ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  submit() {
    this.bookingService.updateBooking({
      pickup:      this.pickup,
      dropoff:     this.dropoff,
      date:        `${this.date}T${this.time}`,
      vehicleType: this.vehicle(),
    });
    this.bookingService.submit();
  }
}