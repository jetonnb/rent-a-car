import { Component, OnInit } from '@angular/core';
import { CarService } from '../../src/app/services/service-car.service';

@Component({
  selector: 'app-seed-cars',
  standalone: true,
  template: '',
})
export class SeedCarsComponent implements OnInit {
  constructor(private carService: CarService) {}

  ngOnInit(): void {
    const initialCars = [
      {
        name: 'BMW M4 Coupe',
        imageUrl: '/assets/car.png',
        pricePerDay: 89,
        rating: 4.8,
        features: ['Luxury', '4 Seats', 'Automatic'],
        ownerName: 'Michael Thompson',
        ownerAvatar: '/assets/owner.png',
      },
      {
        name: 'Mercedes-Benz C-Class',
        imageUrl: '/assets/mercedes-c.jpg',
        pricePerDay: 75,
        rating: 4.7,
        features: ['Luxury', '5 Seats', 'Automatic'],
        ownerName: 'Sarah Johnson',
        ownerAvatar: '/assets/sarah.png',
      },
      {
        name: 'Audi A4 Sedan',
        imageUrl: '/assets/audi-a4.jpg',
        pricePerDay: 65,
        rating: 4.6,
        features: ['Sedan', '5 Seats', 'Automatic'],
        ownerName: 'David Wilson',
        ownerAvatar: '/assets/david.png',
      },
    ];

    for (const car of initialCars) {
      this.carService.addCar(car).then(() => console.log(`${car.name} added.`));
    }
  }
}
