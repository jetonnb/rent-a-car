import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-car-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './car-detail.component.html',
  styleUrls: ['./car-detail.component.scss'],
})
export class CarDetailComponent implements OnInit {
  carId!: number;
  car: any;

  cars = [
    {
      id: 1,
      name: 'Toyota Corolla',
      imageUrl: 'https://via.placeholder.com/600x400?text=Toyota+Corolla',
      pricePerDay: 50,
      description: 'Reliable and fuel efficient.',
    },
    {
      id: 2,
      name: 'BMW 3 Series',
      imageUrl: 'https://via.placeholder.com/600x400?text=BMW+3+Series',
      pricePerDay: 120,
      description: 'Sporty luxury sedan.',
    },
    {
      id: 3,
      name: 'Audi A4',
      imageUrl: 'https://via.placeholder.com/600x400?text=Audi+A4',
      pricePerDay: 100,
      description: 'Premium comfort and style.',
    },
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.carId = Number(this.route.snapshot.paramMap.get('id'));
    this.car = this.cars.find((c) => c.id === this.carId);
  }
}
