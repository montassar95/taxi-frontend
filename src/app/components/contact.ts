import { Component, signal } from '@angular/core';
import { NgClass, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../services/contact.service';

interface FormErrors {
  nom?:     boolean;
  prenom?:  boolean;
  email?:   boolean;
  sujet?:   boolean;
  message?: boolean;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [NgClass, NgIf, FormsModule],
  template: `
    <div class="contact-page">

      <!-- ── HERO ── -->
      <section class="hero">
        <div class="hero-bg">
          <div class="hero-grid"></div>
          <div class="hero-glow"></div>
        </div>
        <br/>
        <div class="hero-content">
          <span class="hero-tag">
            <span class="tag-dot"></span>
            Nous contacter
          </span>
          <h1 class="hero-title">
            N<span class="hero-accent">CK Taxi</span> Services
          </h1>
          <p class="hero-sub">
            Disponible 24h/24 · 7j/7 · Partout en Tunisie
          </p>
        </div>
      </section>

      <!-- ── CORPS ── -->
      <div class="body-wrap">

        <!-- ═══ CARTE PATRON ═══ -->
        <aside class="patron-card">
          <div class="patron-photo-wrap">
            <img src="images/patron.png"
                 alt="Gérant NCK Services Taxi"
                 class="patron-photo"
                 (error)="onImgError($event)" />
            <span class="patron-badge">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              Vérifié
            </span>
          </div>

          <div class="patron-info">
            <h2 class="patron-name">Kaïs Taxi  </h2>
            <p class="patron-role">Gérant · NCK Services Taxi</p>
          </div>

          <div class="patron-divider"></div>

          <div class="patron-contacts">
            <a href="tel:+21653437477" class="pc-item">
              <span class="pc-icon pc-phone">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/>
                </svg>
              </span>
              <div class="pc-text">
                <span class="pc-label">Mobile</span>
                <span class="pc-val">+216 53 437 477</span>
              </div>
            </a>
 
            <a href="https://wa.me/21653437477" target="_blank" class="pc-item">
              <span class="pc-icon pc-mobile">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                  <rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>
                </svg>
              </span>
              <div class="pc-text">
                <span class="pc-label">WhatsApp</span>
                <span class="pc-val">+216 53 437 477</span>
              </div>
            </a>

            <a href="mailto:ncktaxiservice@gmail.com" class="pc-item">
              <span class="pc-icon pc-mail">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </span>
              <div class="pc-text">
                <span class="pc-label">Email</span>
                <span class="pc-val">ncktaxiservice&#64;gmail.com</span>
              </div>
            </a>

            <div class="pc-item pc-item--nolink">
              <span class="pc-icon pc-loc">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
              </span>
              <div class="pc-text">
                <span class="pc-label">Adresse</span>
                <span class="pc-val"> 12 rue imam moslem Carthage Byrsa, 2016, Tunis</span>
              </div>
            </div>
          </div>

          <div class="patron-divider"></div>

          <!-- Horaires -->
          <div class="horaires">
            <div class="h-title">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              Disponibilité
            </div>
            <div class="h-row">
              <span>Lun – Ven</span>
              <span class="h-time">06:00 – 23:00</span>
            </div>
            <div class="h-row">
              <span>Sam – Dim</span>
              <span class="h-time">24h / 24</span>
            </div>
            <div class="h-dispo">
              <span class="dispo-dot"></span>
              Disponible maintenant
            </div>
          </div>

          <!-- Réseaux sociaux -->
          <div class="socials">
            <a href="#" class="soc-btn" title="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
              </svg>
            </a>
            <a href="#" class="soc-btn" title="WhatsApp">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </a>
            <a href="#" class="soc-btn" title="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
          </div>
        </aside>

        <!-- ═══ FORMULAIRE ═══ -->
        <div class="form-col">

          <div class="form-header">
            <h2 class="form-title">Envoyez-nous un message</h2>
            <p class="form-sub">Réservation, question ou partenariat — nous répondons sous 2h.</p>
          </div>

          <!-- Succès -->
          <div class="success-banner" *ngIf="sent()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4ade80" stroke-width="2.5">
              <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
            <div>
              <strong>Message envoyé !</strong>
              <span>Nous vous répondrons dans les plus brefs délais.</span>
            </div>
          </div>

          <form class="contact-form" *ngIf="!sent()" (ngSubmit)="submit()">

            <div class="form-row">
              <div class="field" [ngClass]="{ error: errors().nom }">
                <label>Nom <span class="req">*</span></label>
                <div class="input-wrap">
                  <svg class="fi" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
                  </svg>
                  <input type="text" placeholder="Votre nom" [(ngModel)]="form.nom" name="nom" />
                </div>
                <span class="err-msg" *ngIf="errors().nom">Ce champ est requis</span>
              </div>
              <div class="field" [ngClass]="{ error: errors().prenom }">
                <label>Prénom <span class="req">*</span></label>
                <div class="input-wrap">
                  <svg class="fi" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
                  </svg>
                  <input type="text" placeholder="Votre prénom" [(ngModel)]="form.prenom" name="prenom" />
                </div>
                <span class="err-msg" *ngIf="errors().prenom">Ce champ est requis</span>
              </div>
            </div>

            <div class="form-row">
              <div class="field" [ngClass]="{ error: errors().email }">
                <label>Email <span class="req">*</span></label>
                <div class="input-wrap">
                  <svg class="fi" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                  </svg>
                  <input type="email" placeholder="exemple@email.com" [(ngModel)]="form.email" name="email" />
                </div>
                <span class="err-msg" *ngIf="errors().email">Email invalide</span>
              </div>
              <div class="field">
                <label>Téléphone</label>
                <div class="input-wrap">
                  <svg class="fi" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/>
                  </svg>
                  <input type="tel" placeholder="+216 XX XXX XXX" [(ngModel)]="form.telephone" name="tel" />
                </div>
              </div>
            </div>

            <div class="field" [ngClass]="{ error: errors().sujet }">
              <label>Sujet <span class="req">*</span></label>
              <div class="input-wrap select-wrap">
                <svg class="fi" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>
                </svg>
                <select [(ngModel)]="form.sujet" name="sujet">
                  <option value="">Choisir un sujet…</option>
                  <option value="reservation">Réservation de taxi</option>
                  <option value="tarif">Demande de tarif</option>
                  <option value="reclamation">Réclamation</option>
                  <option value="partenariat">Partenariat</option>
                  <option value="autre">Autre</option>
                </select>
                <svg class="select-arrow" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </div>
              <span class="err-msg" *ngIf="errors().sujet">Veuillez choisir un sujet</span>
            </div>

            <div class="field" [ngClass]="{ error: errors().message }">
              <label>Message <span class="req">*</span></label>
              <div class="textarea-wrap">
                <textarea
                  placeholder="Décrivez votre demande en détail…"
                  [(ngModel)]="form.message"
                  name="message"
                  rows="5">
                </textarea>
                <span class="char-count" [ngClass]="{ warn: form.message.length > 450 }">
                  {{ form.message.length }} / 500
                </span>
              </div>
              <span class="err-msg" *ngIf="errors().message">Message requis (min. 10 caractères)</span>
            </div>

            <div class="urgence-row">
              <label class="toggle-label">
                <span class="toggle-switch" [ngClass]="{ on: form.urgent }">
                  <input type="checkbox" [(ngModel)]="form.urgent" name="urgent" />
                  <span class="toggle-thumb"></span>
                </span>
                <span class="toggle-text">
                  Demande urgente
                  <span class="toggle-sub">Nous vous contactons dans l'heure</span>
                </span>
              </label>
            </div>

            <button class="submit-btn" type="submit" [ngClass]="{ loading: sending() }" [disabled]="sending()">
              <span *ngIf="!sending()">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
                Envoyer le message
              </span>
              <span *ngIf="sending()" class="spinner-wrap">
                <span class="spinner"></span>
                Envoi en cours…
              </span>
            </button>

          </form>
        </div>

      </div>

      <!-- ── MAP ── -->
      <div class="map-section">
        <div class="map-label">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
          </svg>
          Notre bureau — 12 rue imam moslem Carthage Byrsa, 2016, Tunis
        </div>
        <div class="map-frame">
          <iframe
                src="https://www.google.com/maps?q=36.8613812,10.3246593&output=embed"
                width="100%"
                height="100%"
                style="border:0;"
                loading="lazy">
          </iframe>
        </div>
      </div>

    </div>
  `,
  styles: [`
    :host {
      --gold:       #f5a623;
      --gold-dim:   rgba(245,166,35,.12);
      --gold-glow:  rgba(245,166,35,.3);
      --green:      #4ade80;
      --red:        #f87171;
      --bg:         #080d1c;
      --bg1:        #0d1225;
      --bg2:        #111830;
      --border:     rgba(255,255,255,.07);
      --text:       rgba(255,255,255,.88);
      --muted:      rgba(255,255,255,.4);
      --label:      rgba(255,255,255,.3);
    }

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    .contact-page {
      background: var(--bg);
      min-height: 100vh;
      font-family: 'Inter', sans-serif;
      color: var(--text);
    }

    /* HERO */
    .hero {
      position: relative; overflow: hidden;
      padding: 5rem 2rem 4rem; text-align: center;
    }
    .hero-bg { position: absolute; inset: 0; z-index: 0; }
    .hero-grid {
      position: absolute; inset: 0;
      background-image:
        linear-gradient(rgba(245,166,35,.06) 1px, transparent 1px),
        linear-gradient(90deg, rgba(245,166,35,.06) 1px, transparent 1px);
      background-size: 40px 40px;
    }
    .hero-glow {
      position: absolute; top: -80px; left: 50%; transform: translateX(-50%);
      width: 600px; height: 300px; border-radius: 50%;
      background: radial-gradient(ellipse, rgba(245,166,35,.18), transparent 70%);
    }
    .hero-content { position: relative; z-index: 1; }
    .hero-tag {
      display: inline-flex; align-items: center; gap: .5rem;
      font-size: .72rem; font-weight: 700; letter-spacing: .14em;
      text-transform: uppercase; color: var(--gold);
      background: var(--gold-dim); border: 1px solid rgba(245,166,35,.25);
      padding: .35rem .9rem; border-radius: 20px; margin-bottom: 1.5rem;
    }
    .tag-dot {
      width: 6px; height: 6px; border-radius: 50%; background: var(--gold);
      animation: blink 2s ease-in-out infinite;
    }
    @keyframes blink { 0%,100%{opacity:1} 50%{opacity:.3} }
    .hero-title {
      font-size: clamp(2.4rem, 6vw, 4rem); font-weight: 900;
      line-height: 1.1; color: #fff; margin-bottom: 1rem; letter-spacing: -.03em;
    }
    .hero-accent { color: var(--gold); }
    .hero-sub { font-size: .95rem; color: var(--muted); letter-spacing: .04em; }

    /* BODY */
    .body-wrap {
      max-width: 1100px; margin: 0 auto;
      padding: 2.5rem 1.5rem 3rem;
      display: grid; grid-template-columns: 320px 1fr;
      gap: 2.5rem; align-items: start;
    }

    /* PATRON CARD */
    .patron-card {
      background: var(--bg1); border: 1px solid var(--border);
      border-radius: 20px; padding: 1.75rem;
      display: flex; flex-direction: column; gap: 1.25rem;
      position: sticky; top: 1.5rem;
    }
    .patron-photo-wrap { position: relative; align-self: center; }
    .patron-photo {
      width: 110px; height: 110px; border-radius: 50%;
      object-fit: cover; border: 3px solid var(--gold);
      box-shadow: 0 0 0 6px var(--gold-dim), 0 8px 32px rgba(0,0,0,.5);
      display: block;
    }
    .patron-badge {
      position: absolute; bottom: 4px; right: -4px;
      display: flex; align-items: center; gap: .25rem;
      background: var(--green); color: #000;
      font-size: .62rem; font-weight: 800;
      padding: .2rem .5rem; border-radius: 20px;
      border: 2px solid var(--bg1);
    }
    .patron-info { text-align: center; }
    .patron-name { font-size: 1.1rem; font-weight: 800; color: #fff; margin-bottom: .25rem; }
    .patron-role { font-size: .78rem; color: var(--muted); }
    .patron-divider { height: 1px; background: var(--border); }

    .patron-contacts { display: flex; flex-direction: column; gap: .5rem; }
    .pc-item {
      display: flex; align-items: center; gap: .85rem;
      padding: .65rem .75rem; border-radius: 10px;
      background: rgba(255,255,255,.03); border: 1px solid transparent;
      text-decoration: none; transition: all .2s; cursor: pointer;
    }
    .pc-item:hover { background: var(--gold-dim); border-color: rgba(245,166,35,.2); }
    .pc-item--nolink { cursor: default; }
    .pc-item--nolink:hover { background: rgba(255,255,255,.04); border-color: var(--border); }
    .pc-icon {
      width: 34px; height: 34px; border-radius: 9px;
      display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .pc-phone  { background: rgba(245,166,35,.15); color: var(--gold); }
    .pc-mobile { background: rgba(96,165,250,.15);  color: #60a5fa; }
    .pc-mail   { background: rgba(167,139,250,.15); color: #a78bfa; }
    .pc-loc    { background: rgba(74,222,128,.15);  color: var(--green); }
    .pc-text   { display: flex; flex-direction: column; }
    .pc-label  { font-size: .62rem; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; color: var(--label); }
    .pc-val    { font-size: .82rem; font-weight: 600; color: var(--text); }

    .h-title {
      display: flex; align-items: center; gap: .4rem;
      font-size: .68rem; font-weight: 700; text-transform: uppercase;
      letter-spacing: .1em; color: var(--label); margin-bottom: .65rem;
    }
    .h-row {
      display: flex; justify-content: space-between;
      font-size: .8rem; color: var(--muted);
      padding: .3rem 0; border-bottom: 1px solid rgba(255,255,255,.04);
    }
    .h-time { color: var(--text); font-weight: 600; }
    .h-dispo {
      display: flex; align-items: center; gap: .45rem;
      margin-top: .65rem; font-size: .75rem; font-weight: 700; color: var(--green);
    }
    .dispo-dot {
      width: 7px; height: 7px; border-radius: 50%; background: var(--green);
      animation: blink 1.5s ease-in-out infinite;
    }
    .socials { display: flex; gap: .5rem; justify-content: center; }
    .soc-btn {
      width: 40px; height: 40px; border-radius: 10px;
      display: flex; align-items: center; justify-content: center;
      background: rgba(255,255,255,.05); border: 1px solid var(--border);
      color: var(--muted); text-decoration: none; transition: all .22s;
    }
    .soc-btn:hover { background: var(--gold-dim); border-color: rgba(245,166,35,.3); color: var(--gold); }

    /* FORM */
    .form-col { display: flex; flex-direction: column; gap: 1.5rem; }
    .form-title { font-size: 1.5rem; font-weight: 800; color: #fff; margin-bottom: .4rem; letter-spacing: -.02em; }
    .form-sub   { font-size: .85rem; color: var(--muted); }

    .success-banner {
      display: flex; align-items: flex-start; gap: 1rem;
      background: rgba(74,222,128,.08); border: 1px solid rgba(74,222,128,.25);
      border-radius: 14px; padding: 1.25rem 1.5rem;
    }
    .success-banner strong { display: block; color: var(--green); font-size: .95rem; margin-bottom: .2rem; }
    .success-banner span   { font-size: .82rem; color: var(--muted); }

    .contact-form { display: flex; flex-direction: column; gap: 1.1rem; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }

    .field { display: flex; flex-direction: column; gap: .35rem; }
    .field label {
      font-size: .7rem; font-weight: 700; text-transform: uppercase;
      letter-spacing: .09em; color: var(--label);
    }
    .req { color: var(--gold); }

    .input-wrap {
      display: flex; align-items: center; gap: .65rem;
      background: var(--bg2); border: 1.5px solid var(--border);
      border-radius: 11px; padding: .7rem 1rem;
      transition: border-color .2s, box-shadow .2s;
    }
    .input-wrap:focus-within {
      border-color: rgba(245,166,35,.5);
      box-shadow: 0 0 0 3px rgba(245,166,35,.1);
    }
    .field.error .input-wrap { border-color: rgba(248,113,113,.5); }
    .fi { color: var(--muted); flex-shrink: 0; }
    .input-wrap input,
    .input-wrap select {
      flex: 1; background: none; border: none; outline: none;
      color: var(--text); font-size: .88rem; font-family: inherit;
    }
    .input-wrap input::placeholder { color: rgba(255,255,255,.2); }

    .select-wrap { position: relative; }
    .select-wrap select { appearance: none; cursor: pointer; }
    .select-arrow {
      position: absolute; right: 1rem; top: 50%; transform: translateY(-50%);
      color: var(--muted); pointer-events: none;
    }

    .textarea-wrap {
      position: relative; background: var(--bg2);
      border: 1.5px solid var(--border); border-radius: 11px; overflow: hidden;
      transition: border-color .2s, box-shadow .2s;
    }
    .textarea-wrap:focus-within {
      border-color: rgba(245,166,35,.5);
      box-shadow: 0 0 0 3px rgba(245,166,35,.1);
    }
    .field.error .textarea-wrap { border-color: rgba(248,113,113,.5); }
    .textarea-wrap textarea {
      width: 100%; padding: .85rem 1rem; background: none; border: none; outline: none;
      color: var(--text); font-size: .88rem; font-family: inherit;
      resize: vertical; min-height: 130px;
    }
    .textarea-wrap textarea::placeholder { color: rgba(255,255,255,.2); }
    .char-count { position: absolute; bottom: .5rem; right: .75rem; font-size: .65rem; color: var(--label); }
    .char-count.warn { color: var(--red); }
    .err-msg { font-size: .7rem; color: var(--red); }

    .urgence-row {
      padding: .85rem 1rem; background: var(--bg2);
      border: 1.5px solid var(--border); border-radius: 11px;
    }
    .toggle-label { display: flex; align-items: center; gap: .85rem; cursor: pointer; }
    .toggle-switch {
      position: relative; width: 42px; height: 24px;
      background: rgba(255,255,255,.12); border-radius: 12px;
      flex-shrink: 0; transition: background .25s;
    }
    .toggle-switch.on { background: var(--gold); }
    .toggle-switch input { position: absolute; opacity: 0; width: 0; height: 0; }
    .toggle-thumb {
      position: absolute; top: 3px; left: 3px;
      width: 18px; height: 18px; border-radius: 50%;
      background: #fff; box-shadow: 0 1px 4px rgba(0,0,0,.3);
      transition: transform .25s;
    }
    .toggle-switch.on .toggle-thumb { transform: translateX(18px); }
    .toggle-text > span:first-child { font-size: .85rem; font-weight: 700; color: var(--text); }
    .toggle-sub { font-size: .72rem; color: var(--muted); }

    .submit-btn {
      display: flex; align-items: center; justify-content: center; gap: .6rem;
      width: 100%; padding: .95rem;
      background: linear-gradient(135deg, #f5a623, #e07b1a);
      border: none; border-radius: 12px;
      color: #fff; font-size: .95rem; font-weight: 800;
      font-family: inherit; cursor: pointer;
      box-shadow: 0 6px 24px var(--gold-glow); transition: all .22s;
    }
    .submit-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 10px 30px var(--gold-glow); }
    .submit-btn:disabled { opacity: .7; cursor: not-allowed; }

    .spinner-wrap { display: flex; align-items: center; gap: .6rem; }
    .spinner {
      width: 18px; height: 18px; border-radius: 50%;
      border: 2.5px solid rgba(255,255,255,.3); border-top-color: #fff;
      animation: spin .7s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    /* MAP */
    .map-section { max-width: 1100px; margin: 0 auto 3rem; padding: 0 1.5rem; }
    .map-label {
      display: flex; align-items: center; gap: .5rem;
      font-size: .72rem; font-weight: 700; letter-spacing: .08em;
      text-transform: uppercase; color: var(--muted); margin-bottom: .75rem;
    }
    .map-frame {
      height: 280px; border-radius: 16px; overflow: hidden;
      border: 1px solid var(--border); box-shadow: 0 8px 40px rgba(0,0,0,.4);
    }

    /* RESPONSIVE */
    @media (max-width: 820px) {
      .body-wrap { grid-template-columns: 1fr; }
      .patron-card { position: static; }
      .form-row { grid-template-columns: 1fr; }
    }
    @media (max-width: 480px) {
      .hero { padding: 3.5rem 1.25rem 3rem; }
      .body-wrap { padding: 1.5rem 1rem 2rem; }
    }

    /* ── SELECT & OPTIONS ── */
.input-wrap select {
  flex: 1; background: none; border: none; outline: none;
  color: var(--text); font-size: .88rem; font-family: inherit;
  appearance: none; cursor: pointer;
}

    /* Options : fond blanc, texte noir */
    .input-wrap select option {
    background: #ffffff;
    color: #1a1a2e;
    font-size: .88rem;
    padding: .5rem;
    }

    /* Option placeholder (valeur vide) */
    .input-wrap select option[value=""] {
    color: #9ca3af;
    }
  `],
})
 

 export class ContactComponent {
 

  sent    = signal(false);
  sending = signal(false);
  errors  = signal<FormErrors>({});

  form = {
    nom:       '',
    prenom:    '',
    email:     '',
    telephone: '',
    sujet:     '',
    message:   '',
    urgent:    false,
  };

  // Injection via constructeur ✅
  constructor(private contactService: ContactService) {}

  onImgError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='110' height='110' viewBox='0 0 110 110'%3E%3Crect width='110' height='110' rx='55' fill='%230d1225'/%3E%3Ccircle cx='55' cy='42' r='22' fill='%23f5a623' opacity='.9'/%3E%3Cellipse cx='55' cy='95' rx='35' ry='25' fill='%23f5a623' opacity='.9'/%3E%3C/svg%3E`;
  }

  private validate(): boolean {
    const e: FormErrors = {};
    if (!this.form.nom.trim())                                  e.nom     = true;
    if (!this.form.prenom.trim())                               e.prenom  = true;
    if (!this.form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email   = true;
    if (!this.form.sujet)                                       e.sujet   = true;
    if (this.form.message.trim().length < 10)                   e.message = true;
    this.errors.set(e);
    return Object.keys(e).length === 0;
  }

  submit() {
    if (!this.validate()) return;
    this.sending.set(true);

    // Mapper "tel" → "telephone" pour le backend
    const payload = {
      nom:       this.form.nom,
      prenom:    this.form.prenom,
      email:     this.form.email,
      telephone: this.form.telephone,
      sujet:     this.form.sujet,
      message:   this.form.message,
      urgent:    this.form.urgent,
    };

    this.contactService.send(payload).subscribe({
      next: () => {
        this.sending.set(false);
        this.sent.set(true);
      },
      error: () => {
        this.sending.set(false);
        alert('Erreur lors de l\'envoi. Veuillez réessayer.');
      }
    });
  }
}