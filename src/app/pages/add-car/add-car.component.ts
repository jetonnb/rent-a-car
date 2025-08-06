import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CarService } from '../../services/service-car.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-add-car',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './add-car.component.html',
  styleUrls: ['./add-car.component.scss'],
})
export class AddCarComponent implements OnInit {
  carForm!: FormGroup;

  constructor(private fb: FormBuilder, private carService: CarService) {}

  ngOnInit(): void {
    this.carForm = this.fb.group({
      name: ['', Validators.required],
      imageUrl: ['', Validators.required],
      pricePerDay: [0, Validators.required],
      rating: [0, Validators.required],
      features: ['', Validators.required],
      ownerName: ['', Validators.required],
      ownerAvatar: ['', Validators.required],
    });
  }

  onSubmit(): void {
    if (this.carForm.valid) {
      const formValue = this.carForm.value;

      const car = {
        name: formValue.name ?? '',
        imageUrl: formValue.imageUrl ?? '',
        pricePerDay: formValue.pricePerDay ?? 0,
        rating: formValue.rating ?? 0,
        features: (formValue.features ?? '')
          .split(',')
          .map((f: string) => f.trim()),
        ownerName: formValue.ownerName ?? '',
        ownerAvatar: formValue.ownerAvatar ?? '',
      };

      this.carService.addCar(car).then(() => {
        alert('Car added successfully!');
        this.carForm.reset();
      });
    }
  }
}
