import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CarsComponent } from './pages/cars/cars.component';
import { CarDetailComponent } from './pages/car-detail/car-detail.component';
import { ReservationsComponent } from './pages/reservations/reservations.component';
import { AdminReservationsComponent } from './admin-reservations/admin-reservations.component';
import { LoginComponent } from './login/login.component';
import { authGuard } from './auth/auth.guard';
import { SignupComponent } from './signup/sign-up/sign-up.component';
import { AboutComponent } from './pages/about/about.component';
import { ContactComponent } from './pages/contact/contact.component';
import { AddCarComponent } from './pages/add-car/add-car.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'cars', component: CarsComponent },
  { path: 'cars/:id', component: CarDetailComponent },
  { path: 'reservations', component: ReservationsComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'add-car', component: AddCarComponent },
  // { path: 'signup', component: SignupComponent },
];
