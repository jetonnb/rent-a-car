import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
import { provideAuth, getAuth } from '@angular/fire/auth';
import { provideRouter } from '@angular/router';
import { bootstrapApplication } from '@angular/platform-browser';
import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideFirebaseApp(() =>
      initializeApp({
        apiKey: 'AIzaSyDwT4yDB_WjyhqEQdgmmeWw0VCV1LjkmXE',
        authDomain: 'rent-a-car-f5769.firebaseapp.com',
        projectId: 'rent-a-car-f5769',
        storageBucket: 'rent-a-car-f5769.appspot.com',
        messagingSenderId: '717012512531',
        appId: '1:717012512531:web:b79d7a068558135b2134e6',
      })
    ),
    provideFirestore(() => getFirestore()),
    provideAuth(() => getAuth()),
  ],
});
