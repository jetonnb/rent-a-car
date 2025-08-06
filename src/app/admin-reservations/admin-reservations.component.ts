import { Component, OnInit } from '@angular/core';
import {
  Firestore,
  collection,
  collectionData,
  deleteDoc,
  doc,
  getDoc,
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Auth, signOut } from '@angular/fire/auth';

@Component({
  selector: 'app-admin-reservations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-reservations.component.html',
  styleUrls: ['./admin-reservations.component.scss'],
})
export class AdminReservationsComponent implements OnInit {
  reservations$: Observable<any[]>;
  isAdmin = false;
  loading = true;

  constructor(
    private firestore: Firestore,
    private auth: Auth,
    private router: Router
  ) {
    const reservationsCollection = collection(this.firestore, 'reservations');
    this.reservations$ = collectionData(reservationsCollection, {
      idField: 'id',
    });
  }

  async ngOnInit() {
    const user = this.auth.currentUser;
    if (!user) {
      this.router.navigate(['/login']);
      return;
    }

    // Check user's role
    const userDocRef = doc(this.firestore, `users/${user.uid}`);
    const userSnap = await getDoc(userDocRef);

    if (userSnap.exists()) {
      const data = userSnap.data();
      if (data['role'] === 'admin') {
        this.isAdmin = true;
      } else {
        alert('Access denied: not an admin.');
        this.router.navigate(['/']);
      }
    } else {
      alert('No user data found.');
      this.router.navigate(['/']);
    }

    this.loading = false;
  }

  async deleteReservation(id: string) {
    try {
      await deleteDoc(doc(this.firestore, 'reservations', id));
      alert('Reservation deleted!');
    } catch (error) {
      console.error('Error deleting reservation:', error);
      alert('Failed to delete reservation.');
    }
  }

  logout() {
    signOut(this.auth)
      .then(() => {
        this.router.navigate(['/login']);
      })
      .catch((error) => {
        console.error('Logout error', error);
      });
  }
}
