import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormGroup,
  FormBuilder,
  Validators,
} from '@angular/forms';
import { Firestore, collection, addDoc } from '@angular/fire/firestore';
import { Auth } from '@angular/fire/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-reservations',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './reservations.component.html',
  styleUrls: ['./reservations.component.scss'],
})
export class ReservationsComponent {
  reservationForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private firestore: Firestore,
    private auth: Auth,
    private router: Router
  ) {
    this.reservationForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      pickupDate: ['', Validators.required],
      returnDate: ['', Validators.required],
      carModel: ['', Validators.required],
    });
  }

  isInvalid(controlName: string): boolean {
    const control = this.reservationForm.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  async onSubmit() {
    if (this.reservationForm.valid) {
      const user = this.auth.currentUser;
      if (!user) {
        alert('Please log in to make a reservation.');
        this.router.navigate(['/login']);
        return;
      }

      const data = {
        ...this.reservationForm.value,
        userId: user.uid,
        createdAt: new Date(),
      };

      try {
        await addDoc(collection(this.firestore, 'reservations'), data);
        alert('Reservation saved to Firestore!');
        this.reservationForm.reset();
      } catch (error) {
        console.error('Error adding document: ', error);
        alert('Failed to save reservation.');
      }
    } else {
      this.reservationForm.markAllAsTouched();
    }
  }
}
