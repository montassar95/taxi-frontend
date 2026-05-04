import { Component, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { TranslationService } from '../translation.service';
import { Lang } from '../translations';

@Component({
  selector: 'app-lang-switcher',
  standalone: true,
  imports: [NgClass],
  template: `
    <div class="lang-switcher">
      @for (l of langs; track l.code) {
        <button
          [ngClass]="{ active: i18n.currentLang() === l.code }"
          (click)="i18n.setLang(l.code)"
          [attr.aria-label]="l.ariaLabel"
          [attr.title]="l.ariaLabel">
          <span class="flag">{{ l.flag }}</span>
          <span class="code">{{ l.label }}</span>
        </button>
      }
    </div>
  `,
 // lang-switcher.component.ts — styles corrigés
styles: [`
  .lang-switcher {
    display: flex; gap: .35rem; align-items: center;
  }
  button {
    display: flex; align-items: center; gap: 5px;
    background: rgba(255,255,255,.07);
    border: 1.5px solid rgba(255,255,255,.15);
    border-radius: 8px;
    color: rgba(255,255,255,.8);
    font-size: .78rem; font-weight: 700;
    padding: .32rem .65rem; cursor: pointer;
    transition: all .22s; line-height: 1;
    white-space: nowrap; min-height: 34px;
    /* ✅ reset des styles natifs Samsung/Android */
    -webkit-appearance: none;
    appearance: none;
    -webkit-tap-highlight-color: transparent;
  }
  button:hover { border-color: rgba(245,166,35,.6); color: #f5a623; background: rgba(245,166,35,.1); }
  button.active { background: #f5a623 !important; border-color: #f5a623 !important; color: #fff !important; }

  .flag { font-size: 15px; line-height: 1; display: inline-block; }
  .code { font-size: .75rem; font-weight: 700; }

  /* Desktop nav scrollée — fond clair */
  :host-context(nav.scrolled) button {
    background: rgba(0,0,0,.05);
    border-color: rgba(0,0,0,.15);
    color: #444;
  }
  :host-context(nav.scrolled) button.active {
    background: #f5a623 !important;
    border-color: #f5a623 !important;
    color: #fff !important;
  }

  /* ✅ Dans le drawer — forcer fond sombre toujours */
  :host-context(.mob-drawer) button,
  :host-context(.drawer-lang-row) button,
  :host-context(.lang-wrap) button {
    background: rgba(255,255,255,.08) !important;
    border-color: rgba(255,255,255,.18) !important;
    color: rgba(255,255,255,.85) !important;
  }
  :host-context(.mob-drawer) button.active,
  :host-context(.drawer-lang-row) button.active,
  :host-context(.lang-wrap) button.active {
    background: #f5a623 !important;
    border-color: #f5a623 !important;
    color: #fff !important;
  }
`],
})
export class LangSwitcherComponent {
  i18n = inject(TranslationService);

  langs: { code: Lang; label: string; flag: string; ariaLabel: string }[] = [
    { code: 'fr', label: 'FR', flag: '🇫🇷', ariaLabel: 'Français'  },
    { code: 'en', label: 'EN', flag: '🇬🇧', ariaLabel: 'English'   },
    { code: 'ar', label: 'ع',  flag: '🇹🇳', ariaLabel: 'العربية'   },
  ];
}