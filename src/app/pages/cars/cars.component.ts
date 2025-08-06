import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

declare var bootstrap: any;

interface Car {
  id: number;
  name: string;
  imageUrl: string;
  pricePerDay: number;
  rating: number;
  features: string[];
  ownerName: string;
  ownerAvatar: string;
}

@Component({
  selector: 'app-cars',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cars.component.html',
  styleUrls: ['./cars.component.scss'],
})
export class CarsComponent {
  selectedCar: Car | null = null;

  cars: Car[] = [
    {
      id: 1,
      name: 'BMW M4 Coupe',
      imageUrl: '/assets/car.png',
      pricePerDay: 89,
      rating: 4.8,
      features: ['Luxury', '4 Seats', 'Automatic'],
      ownerName: 'Michael Thompson',
      ownerAvatar: '/assets/owner.png',
    },
    {
      id: 2,
      name: 'Mercedes-Benz C-Class',
      imageUrl: '/assets/mercedes-c.jpg',
      pricePerDay: 75,
      rating: 4.7,
      features: ['Luxury', '5 Seats', 'Automatic'],
      ownerName: 'Sarah Johnson',
      ownerAvatar: '/assets/sarah.png',
    },
    {
      id: 3,
      name: 'Audi A4 Sedan',
      imageUrl: '/assets/audi-a4.jpg',
      pricePerDay: 65,
      rating: 4.6,
      features: ['Sedan', '5 Seats', 'Automatic'],
      ownerName: 'David Wilson',
      ownerAvatar: '/assets/david.png',
    },
  ];

  openModal(car: Car) {
    this.selectedCar = car;
    const modal = new bootstrap.Modal(
      document.getElementById('contactOwnerModal')
    );
    modal.show();
  }
}
