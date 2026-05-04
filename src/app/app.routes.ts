import { Routes } from '@angular/router';
import { adminGuard } from './admin/guards/admin.guard';
import { LayoutComponent } from './layout.component';
import { ContactComponent } from './components/contact';

export const routes: Routes = [
  // ── Site public ──


   {
    path: '',
    component: LayoutComponent,
    children: [

{
    path: '',
    loadComponent: () =>
      import('./home/home').then(m => m.HomeComponent),
  },
  {
    path: 'suivi',
    loadComponent: () =>
      import('./taxi-map/taxi-map').then(m => m.TaxiMapComponent),
  },
  {
    path: 'reserver',
    loadComponent: () =>
    import('./booking-page/booking-page')
      .then(m => m.BookingPageComponent),
  },

  {
    path: 'guide',
    loadComponent: () =>
    import('./how-it-works-video/how-it-works-video')
      .then(m => m.HowItWorksVideoComponent),
  },
 { path: 'contact', component: ContactComponent }
  //   {
  //   path: 'guide',
  //   loadComponent: () =>
  //     import('./components/how-it-works/how-it-works').then(m => m.HowItWorksComponent),
  // },
 
 
  
        ]
  }
, // ── Admin ──
  {
    path: 'admin',
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import('./admin/login/login').then(m => m.AdminLoginComponent),
      },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./admin/dashboard/dashboard').then(m => m.Dashboard),
        canActivate: [adminGuard]
      },
      {
        path: 'rides',
        loadComponent: () =>
          import('./admin/rides/rides').then(m => m.Rides),
        canActivate: [adminGuard]
      },
      {
        path: 'map',
        loadComponent: () =>
          import('./admin/map/admin-map').then(m => m.AdminMapComponent),
        canActivate: [adminGuard]
      },
       {
        path: 'requests',
        loadComponent: () =>
          import('./admin/requests/requests').then(m => m.RequestsComponent),
        canActivate: [adminGuard]
      },
      // Dans le bloc admin children, ajoutez :
{
  path: 'messages',
  loadComponent: () =>
    import('./admin/messages/messages').then(m => m.MessagesComponent),
  canActivate: [adminGuard]
},
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      }
    ]
  },

  { path: '**', redirectTo: '' }
  
  
];