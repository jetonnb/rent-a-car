// src/app/services/service-car.service.ts
import { Injectable } from '@angular/core';
import {
  collection,
  Firestore,
  collectionData,
  addDoc,
  doc,
  deleteDoc,
  updateDoc,
} from '@angular/fire/firestore';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';

export interface Car {
  id?: string; // Firestore ID
  name: string;
  imageUrl: string;
  pricePerDay: number;
  rating: number;
  features: string[];
  ownerName: string;
  ownerAvatar: string;
}

@Injectable({ providedIn: 'root' })
export class CarService {
  private firestore = inject(Firestore);
  private carsCollection = collection(this.firestore, 'cars');

  // Fetch cars from Firestore
  getCars(): Observable<Car[]> {
    return collectionData(this.carsCollection, { idField: 'id' }) as Observable<
      Car[]
    >;
  }

  // Add a new car
  addCar(car: Car) {
    return addDoc(this.carsCollection, car);
  }

  // Update an existing car
  updateCar(carId: string, updatedData: Partial<Car>) {
    const carDoc = doc(this.firestore, `cars/${carId}`);
    return updateDoc(carDoc, updatedData);
  }

  // Delete a car
  deleteCar(carId: string) {
    const carDoc = doc(this.firestore, `cars/${carId}`);
    return deleteDoc(carDoc);
  }
}
