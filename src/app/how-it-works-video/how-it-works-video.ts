import { Component } from '@angular/core';
import { VideoComponent } from '../components/video/video.component';
import { FeaturesComponent } from '../components/features/features';
import { HowItWorksComponent } from '../components/how-it-works/how-it-works';

@Component({
  selector: 'app-how-it-works-video',
  standalone: true,
  imports: [VideoComponent, FeaturesComponent , HowItWorksComponent],
  templateUrl: './how-it-works-video.html',
  styleUrls: ['./how-it-works-video.scss']
})
export class HowItWorksVideoComponent {}