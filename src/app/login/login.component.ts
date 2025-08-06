import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Auth, signInWithEmailAndPassword } from '@angular/fire/auth';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, doc, getDoc, setDoc } from '@angular/fire/firestore';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  username = '';
  email = '';
  password = '';

  constructor(
    private auth: Auth,
    private firestore: Firestore,
    private router: Router
  ) {}

  async login() {
    try {
      const cred = await signInWithEmailAndPassword(
        this.auth,
        this.email,
        this.password
      );

      // 🔥 ensure user exists in Firestore
      const uid = cred.user.uid;
      const userDoc = doc(this.firestore, `users/${uid}`);
      const snap = await getDoc(userDoc);
      if (!snap.exists()) {
        await setDoc(userDoc, {
          email: this.email,
          role: 'user',
          createdAt: new Date(),
          username: this.username,
        });
        console.log('Created Firestore user document');
      }

      alert('Logged in!');
      this.router.navigate(['/admin']);
    } catch (error) {
      console.error('Login error', error);
      alert('Failed to login');
    }
  }

  logout() {
    this.auth
      .signOut()
      .then(() => {
        alert('Logged out!');
        this.router.navigate(['/']);
      })
      .catch((error) => {
        console.error('Logout error', error);
        alert('Failed to logout');
      });
  }
}
