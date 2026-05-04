import { Component } from '@angular/core';
import { AppDownloadComponent } from '../components/app-download/app-download';
import { FeaturesComponent } from '../components/features/features';
import { FooterComponent } from '../components/footer/footer';
import { HeroComponent } from '../components/hero/hero';
import { HowItWorksComponent } from '../components/how-it-works/how-it-works';
import { NavbarComponent } from '../components/navbar/navbar';
import { PricingComponent } from '../components/pricing/pricing';
import { ServicesComponent } from '../components/services/services';
import { TestimonialsComponent } from '../components/testimonials/testimonials';
import { PartnersComponent } from '../partners/partners';
import { TaxiMapComponent } from '../taxi-map/taxi-map';
import { BookingFormsComponent } from '../components/booking-forms/booking-forms';
import { VideoComponent } from '../components/video/video.component';  // ✅ AJOUTER CETTE LIGNE 
  

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    
    HeroComponent, 
    ServicesComponent, 
   
   
    FeaturesComponent, 
    PartnersComponent,
    
    TestimonialsComponent,
   
    AppDownloadComponent 
  ],
  template: `
      <app-hero />
      <app-services />
      
    
      <app-features />
      <app-partners />
     
      <app-testimonials />
      <app-download />
     

        
  `,
    
})
export class HomeComponent {}