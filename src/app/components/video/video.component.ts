import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-video',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './video.component.html',
  styleUrls: ['./video.component.scss']
})
export class VideoComponent implements OnInit {
  isPlaying = false;
  videoUrl: SafeResourceUrl | null = null;

  private youtubeId = 'VAc6Fose_g8';

  // On commence avec hqdefault (toujours dispo) comme fallback sûr
  previewImage = `https://img.youtube.com/vi/${this.youtubeId}/hqdefault.jpg`;

  // Ordre de priorité des qualités
  private thumbnailQualities = [
    'maxresdefault', // 1280x720 — pas toujours dispo
    'sddefault',     // 640x480
    'hqdefault',     // 480x360 — toujours dispo ✅
  ];
  private qualityIndex = 0;

  constructor(private sanitizer: DomSanitizer) {}

  ngOnInit(): void {
    this.loadBestThumbnail();
  }

  // ✅ Teste les qualités en cascade jusqu'à trouver la vraie miniature
  private loadBestThumbnail(): void {
    const tryLoad = (index: number) => {
      if (index >= this.thumbnailQualities.length) return;

      const quality = this.thumbnailQualities[index];
      const url = `https://img.youtube.com/vi/${this.youtubeId}/${quality}.jpg`;
      const img = new Image();

      img.onload = () => {
        // YouTube renvoie une image 120x90 grise quand la qualité n'existe pas
        if (img.width > 120) {
          this.previewImage = url; // ✅ Vraie miniature trouvée
        } else {
          tryLoad(index + 1); // ❌ Image grise → essayer qualité suivante
        }
      };

      img.onerror = () => tryLoad(index + 1);
      img.src = url;
    };

    tryLoad(0);
  }

  playVideo(): void {
    this.isPlaying = true;
    const url = `https://www.youtube.com/embed/${this.youtubeId}?autoplay=1&rel=0&modestbranding=1&fs=1`;
    this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  closeVideo(): void {
    this.isPlaying = false;
    this.videoUrl = null;
  }
}