import { Component } from '@angular/core';
import { BookingFormsComponent } from '../components/booking-forms/booking-forms';
import { PricingComponent } from '../components/pricing/pricing';

@Component({
  selector: 'app-booking-page',
  standalone: true,
  imports: [BookingFormsComponent, PricingComponent],
  templateUrl: './booking-page.html',
  styleUrls: ['./booking-page.scss']
})
export class BookingPageComponent {}