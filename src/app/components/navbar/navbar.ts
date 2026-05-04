import { Component, signal, HostListener, inject } from '@angular/core';
import { NgClass, NgIf } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslationService } from '../../i18n/translation.service';
import { Lang } from '../../i18n/translations';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [NgClass, RouterLink, RouterLinkActive, NgIf],
  template: `
    <nav [ngClass]="{ scrolled: isScrolled() }">
      <div class="nav-container">

        <a class="logo" routerLink="/" (click)="closeMenu()">
          <img src="images/logo2027.png" alt="NCK-TAXI" />
        </a>

        <!-- Desktop links -->
        <ul class="desktop-links">
          <li><a routerLink="/" routerLinkActive="active">{{ t()('nav.services') }}</a></li>
          <li><a routerLink="/guide" routerLinkActive="active">{{ t()('nav.howItWorks') }}</a></li>
         
          <li><a routerLink="/reserver" routerLinkActive="active">Réserver</a></li>
          <li><a routerLink="/contact" routerLinkActive="active">Contact</a></li>
        
          <li>
            <a routerLink="/suivi" routerLinkActive="active-link" class="live-link">
              <span class="live-dot"></span>
              {{ t()('nav.live') }}
            </a>
          </li>

          <!-- Séparateur langues -->
          <li class="lang-separator"></li>

          <!-- Langue FR -->
          <li class="lang-li">
            <button
               class="lang-btn"
               [ngClass]="{ active: currentLang() === 'fr' }"
               (click)="setLang('fr')"
               title="Français">
              <img src="images/flag-fr.png" alt="Français" />
            </button>
          </li>

          <!-- Langue EN -->
          <li class="lang-li">
            <button
               class="lang-btn"
               [ngClass]="{ active: currentLang() === 'en' }"
               (click)="setLang('en')"
               title="English">
              <img src="images/flag-en.png" alt="English" />
            </button>
          </li>

          <!-- Langue AR -->
          <li class="lang-li">
            <button
               class="lang-btn"
               [ngClass]="{ active: currentLang() === 'ar' }"
               (click)="setLang('ar')"
               title="العربية">
              <img src="images/flag-ar.png" alt="العربية" />
            </button>
          </li>
        </ul>

        <!-- Desktop actions -->
        <div class="desktop-actions">
          <a class="btn-outline" href="/admin/login">{{ t()('nav.login') }}</a>
          <a class="btn-primary" routerLink="/suivi">
            <span class="live-dot-sm"></span>
            {{ t()('nav.liveTaxis') }}
          </a>
        </div>

        <!-- Burger -->
        <button class="burger"
                [ngClass]="{ active: menuOpen() }"
                (click)="toggleMenu()"
                aria-label="Ouvrir le menu">
          <span></span><span></span><span></span>
        </button>

      </div>
    </nav>

    <!-- Overlay -->
    <div class="mob-overlay"
         [ngClass]="{ open: menuOpen() }"
         (click)="closeMenu()">
    </div>

    <!-- Drawer -->
    <aside class="mob-drawer" [ngClass]="{ open: menuOpen() }">

      <div class="drawer-header">
        <img src="images/logo2027.png" alt="NCK-TAXI" class="drawer-logo" />
        <button class="drawer-close" (click)="closeMenu()">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M18 6L6 18M6 6l12 12"/>
          </svg>
        </button>
      </div>

      <!-- Navigation links -->
      <nav class="drawer-nav">

        <a routerLink="/" routerLinkActive="active" (click)="closeMenu()" class="drawer-link">
          <svg class="dl-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
          </svg>
          {{ t()('nav.services') }}
        </a>

        <a routerLink="/guide" routerLinkActive="active" (click)="closeMenu()" class="drawer-link">
          <svg class="dl-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>
          </svg>
          {{ t()('nav.howItWorks') }}
        </a>
        
 
        <a routerLink="/reserver" routerLinkActive="active" (click)="closeMenu()" class="drawer-link">
          <svg class="dl-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
          {{ t()('nav.pricing') }}
        </a>
 <a routerLink="/contact" routerLinkActive="active" (click)="closeMenu()" class="drawer-link">
          <svg class="dl-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>
          </svg>
         Contact
        </a>
        <a routerLink="/suivi" routerLinkActive="active-link" (click)="closeMenu()" class="drawer-link">
          <span class="live-dot dl-live"></span>
          {{ t()('nav.live') }}
        </a>

        <div class="drawer-sep"></div>

        <div class="drawer-lang-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/>
          </svg>
          {{ t()('nav.language') }}
        </div>

        <!-- Langue FR -->
        <a class="drawer-link drawer-lang-link"
           [ngClass]="{ 'lang-active': currentLang() === 'fr' }"
           (click)="setLang('fr'); closeMenu()">
          <img src="images/flag-fr.png" alt="FR" class="dl-flag-img" />
          Français
          <span class="lang-check" *ngIf="currentLang() === 'fr'">✓</span>
        </a>

        <!-- Langue EN -->
        <a class="drawer-link drawer-lang-link"
           [ngClass]="{ 'lang-active': currentLang() === 'en' }"
           (click)="setLang('en'); closeMenu()">
          <img src="images/flag-en.png" alt="EN" class="dl-flag-img" />
          English
          <span class="lang-check" *ngIf="currentLang() === 'en'">✓</span>
        </a>

        <!-- Langue AR -->
        <a class="drawer-link drawer-lang-link"
           [ngClass]="{ 'lang-active': currentLang() === 'ar' }"
           (click)="setLang('ar'); closeMenu()">
          <img src="images/flag-ar.png" alt="AR" class="dl-flag-img" />
          العربية
          <span class="lang-check" *ngIf="currentLang() === 'ar'">✓</span>
        </a>

      </nav>

      <div class="drawer-sep"></div>

      <!-- Boutons action -->
      <div class="drawer-actions">
        <a class="drawer-btn-outline" href="#">{{ t()('nav.login') }}</a>
        <a class="drawer-btn-primary" routerLink="/suivi" (click)="closeMenu()">
          <span class="live-dot-sm"></span>
          {{ t()('nav.liveTaxis') }}
        </a>
      </div>

    </aside>
  `,
  styles: [`
    :host {
      --accent:      #f5a623;
      --accent-dim:  rgba(245,166,35,.13);
      --accent-glow: rgba(245,166,35,.3);
      --green:       #4ade80;
      --nav-bg:      rgba(8,13,30,.85);
      --nav-solid:   #08111e;
      --drawer-bg:   #08111e;
      --drawer-w:    min(300px, 85vw);
    }

    /* ══ NAV ══ */
    nav {
      position: fixed; top: 0; left: 0; right: 0;
      z-index: 900; padding: .85rem 0;
      background: var(--nav-bg);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border-bottom: 1px solid rgba(245,166,35,.18);
      transition: background .3s, box-shadow .3s;
    }
    nav.scrolled {
      background: var(--nav-solid);
      box-shadow: 0 4px 24px rgba(0,0,0,.4);
    }
    .nav-container {
      max-width: 1200px; margin: 0 auto;
      padding: 0 1.25rem;
      display: flex; align-items: center; gap: 1rem;
    }
    .logo { display: flex; align-items: center; text-decoration: none; flex-shrink: 0; }
    .logo img { height: 40px; width: auto; object-fit: contain; display: block; }

    /* ── Desktop links ── */
    .desktop-links {
      display: flex; list-style: none; gap: .1rem; margin: 0; padding: 0; flex: 1;
      align-items: center;
    }
    .desktop-links li {
      display: flex; align-items: center;
    }
    .desktop-links a {
      display: block; color: rgba(255,255,255,.85); text-decoration: none;
      font-weight: 500; font-size: .875rem;
      padding: .45rem .8rem; border-radius: 10px;
      transition: color .2s, background .2s; white-space: nowrap;
    }
    .desktop-links a:hover { color: #fff; background: var(--accent-dim); }
    .active-link { color: var(--accent) !important; }

    .live-link { display: inline-flex; align-items: center; gap: .4rem; }
    .live-dot, .live-dot-sm {
      border-radius: 50%; background: var(--green);
      display: inline-block; flex-shrink: 0;
      animation: pulse 2s infinite;
    }
    .live-dot    { width: 7px; height: 7px; }
    .live-dot-sm { width: 6px; height: 6px; }
    @keyframes pulse {
      0%  { box-shadow: 0 0 0 0   rgba(74,222,128,.7); }
      65% { box-shadow: 0 0 0 5px rgba(74,222,128,0);  }
      100%{ box-shadow: 0 0 0 0   rgba(74,222,128,0);  }
    }

    /* Séparateur langues */
    .lang-separator {
      width: 1px; height: 20px;
      background: rgba(245,166,35,.2);
      margin: 0 .3rem;
      flex-shrink: 0;
    }

    /* Container langues */
    .lang-li {
      display: flex; align-items: center;
    }

    /* ── Bouton langue avec image PNG ── */
    .lang-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 38px;
      height: 30px;
      padding: 3px 5px;
      background: rgba(255,255,255,.07);
      border: 1.5px solid rgba(255,255,255,.12);
      border-radius: 6px;
      cursor: pointer;
      transition: all .2s;
      overflow: hidden;
      -webkit-tap-highlight-color: transparent;
    }
    .lang-btn img {
      width: 28px;
      height: 20px;
      object-fit: cover;
      border-radius: 3px;
      display: block;
      pointer-events: none;
    }
    .lang-btn:hover {
      border-color: rgba(245,166,35,.5);
      box-shadow: 0 0 0 2px rgba(245,166,35,.2);
      background: rgba(245,166,35,.08);
    }
    .lang-btn.active {
      border-color: var(--accent);
      box-shadow: 0 0 0 2px rgba(245,166,35,.35);
      background: rgba(245,166,35,.1);
    }

    /* ── Desktop actions ── */
    .desktop-actions {
      display: flex; align-items: center; gap: .65rem; margin-left: auto;
    }
    .btn-outline {
      padding: .48rem 1.1rem;
      border: 1.5px solid rgba(245,166,35,.55);
      border-radius: 25px; color: var(--accent);
      font-weight: 600; font-size: .85rem;
      text-decoration: none; white-space: nowrap; transition: all .22s;
    }
    .btn-outline:hover { background: var(--accent); color: #fff; }
    .btn-primary {
      padding: .48rem 1.1rem;
      background: linear-gradient(135deg, #f5a623, #e07b1a);
      border-radius: 25px; color: #fff;
      font-weight: 600; font-size: .85rem;
      text-decoration: none; white-space: nowrap;
      display: flex; align-items: center; gap: .4rem;
      box-shadow: 0 2px 12px var(--accent-glow); transition: all .22s;
    }
    .btn-primary:hover { transform: translateY(-1px); }

    /* ── Burger ── */
    .burger {
      display: none; flex-direction: column; justify-content: center; gap: 5px;
      background: none; border: none; cursor: pointer;
      padding: .35rem; width: 38px; height: 38px;
      border-radius: 8px; flex-shrink: 0; transition: background .2s;
    }
    .burger:hover { background: var(--accent-dim); }
    .burger span {
      display: block; width: 22px; height: 2px;
      background: var(--accent); border-radius: 2px;
      transition: transform .3s, opacity .3s, width .3s;
      transform-origin: center;
    }
    .burger.active span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
    .burger.active span:nth-child(2) { opacity: 0; width: 0; }
    .burger.active span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

    /* ══ OVERLAY ══ */
    .mob-overlay {
      position: fixed; inset: 0; z-index: 940;
      background: rgba(0,0,0,.65);
      visibility: hidden; opacity: 0; pointer-events: none;
      transition: opacity .35s, visibility .35s;
    }
    .mob-overlay.open { visibility: visible; opacity: 1; pointer-events: all; }

    /* ══ DRAWER ══ */
    .mob-drawer {
      position: fixed; top: 0; right: 0; bottom: 0;
      width: var(--drawer-w); z-index: 950;
      background-color: #08111e;
      border-left: 1px solid rgba(245,166,35,.2);
      box-shadow: -8px 0 40px rgba(0,0,0,.7);
      display: flex; flex-direction: column;
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
      transform: translateX(100%);
      visibility: hidden;
      transition: transform .38s cubic-bezier(.4,0,.2,1), visibility .38s;
    }
    .mob-drawer.open { transform: translateX(0); visibility: visible; }

    /* Header drawer */
    .drawer-header {
      display: flex; align-items: center; justify-content: space-between;
      padding: 1rem 1.25rem;
      border-bottom: 1px solid rgba(255,255,255,.08);
      flex-shrink: 0;
      background-color: #08111e;
    }
    .drawer-logo { height: 34px; width: auto; object-fit: contain; }
    .drawer-close {
      width: 36px; height: 36px;
      display: flex; align-items: center; justify-content: center;
      background: rgba(255,255,255,.07);
      border: 1px solid rgba(255,255,255,.12);
      border-radius: 8px; cursor: pointer; transition: all .2s;
    }
    .drawer-close svg { width: 16px; height: 16px; stroke: rgba(255,255,255,.8); }

    /* ── Liens navigation drawer ── */
    .drawer-nav {
      display: flex; flex-direction: column;
      padding: .65rem .85rem; gap: .08rem; flex: 1;
      background-color: #08111e;
    }

    .drawer-link {
      display: flex; align-items: center; gap: .75rem;
      color: rgba(255,255,255,.85) !important;
      text-decoration: none !important;
      font-weight: 500; font-size: .95rem;
      padding: .85rem .9rem;
      border-radius: 10px;
      border-bottom: 1px solid rgba(255,255,255,.05);
      transition: background .2s, color .2s;
      min-height: 50px;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
      background: none;
      border-left: none; border-right: none; border-top: none;
      width: 100%; text-align: left;
      font-family: inherit;
    }
    .drawer-link:last-child { border-bottom: none; }
    .drawer-link:hover,
    .drawer-link:active {
      background: rgba(245,166,35,.1) !important;
      color: var(--accent) !important;
    }

    .dl-icon {
      width: 18px; height: 18px; flex-shrink: 0;
      stroke: rgba(255,255,255,.35); transition: stroke .2s;
    }
    .drawer-link:hover .dl-icon { stroke: var(--accent); }

    .dl-live {
      width: 18px; height: 18px;
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0;
    }

    /* Séparateur */
    .drawer-sep {
      height: 1px; background: rgba(255,255,255,.08);
      margin: .35rem 0; flex-shrink: 0;
    }

    /* Titre section langue */
    .drawer-lang-title {
      display: flex; align-items: center; gap: .5rem;
      padding: .55rem .9rem;
      font-size: .72rem; font-weight: 700;
      color: rgba(255,255,255,.35);
      letter-spacing: .08em; text-transform: uppercase;
    }
    .drawer-lang-title svg {
      width: 14px; height: 14px;
      stroke: rgba(255,255,255,.3);
    }

    /* ── Drapeau PNG dans le drawer ── */
    .dl-flag-img {
      width: 26px;
      height: 18px;
      object-fit: cover;
      border-radius: 3px;
      flex-shrink: 0;
      pointer-events: none;
    }

    /* Langue active */
    .lang-active {
      color: var(--accent) !important;
      background: rgba(245,166,35,.08) !important;
    }
    .lang-check {
      margin-left: auto;
      font-size: .9rem;
      color: var(--accent);
      font-weight: 900;
    }

    /* ── Actions bas drawer ── */
    .drawer-actions {
      display: flex; flex-direction: column; gap: .65rem;
      padding: .85rem 1.25rem 2rem;
      background-color: #08111e; flex-shrink: 0;
    }
    .drawer-btn-outline {
      display: flex; align-items: center; justify-content: center;
      padding: .85rem; min-height: 50px;
      border: 1.5px solid rgba(245,166,35,.6);
      border-radius: 12px; color: var(--accent) !important;
      font-weight: 700; font-size: .95rem;
      text-decoration: none; transition: all .22s;
      -webkit-tap-highlight-color: transparent;
    }
    .drawer-btn-outline:active { background: var(--accent); color: #fff !important; }
    .drawer-btn-primary {
      display: flex; align-items: center; justify-content: center; gap: .5rem;
      padding: .85rem; min-height: 50px;
      background: linear-gradient(135deg, #f5a623, #e07b1a);
      border-radius: 12px; color: #fff !important;
      font-weight: 700; font-size: .95rem;
      text-decoration: none;
      box-shadow: 0 4px 18px rgba(245,166,35,.35);
      -webkit-tap-highlight-color: transparent;
    }

    /* ══ RESPONSIVE ══ */
    @media (max-width: 900px) {
      .desktop-links   { display: none; }
      .desktop-actions { display: none; }
      .burger          { display: flex; }
    }
    @media (max-width: 380px) {
      .logo img { height: 34px; }
      .nav-container { padding: 0 .9rem; }
    }
  `],
})
export class NavbarComponent {
  private i18n = inject(TranslationService);
  readonly t   = this.i18n.t;

  currentLang = this.i18n.currentLang;
  setLang(code: Lang) { this.i18n.setLang(code); }

  langs = [
    { code: 'fr' as Lang, label: 'Français', flag: '🇫🇷' },
    { code: 'en' as Lang, label: 'English',  flag: '🇬🇧' },
    { code: 'ar' as Lang, label: 'العربية',  flag: '🇹🇳' },
  ];

  isScrolled = signal(false);
  menuOpen   = signal(false);

  @HostListener('window:scroll')
  onScroll() { this.isScrolled.set(window.scrollY > 60); }

  @HostListener('window:keydown.escape')
  onEscape() { this.closeMenu(); }

  toggleMenu() { this.menuOpen.update(v => !v); }
  closeMenu()  { this.menuOpen.set(false); }
}