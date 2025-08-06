import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Auth, createUserWithEmailAndPassword } from '@angular/fire/auth';
import { Firestore, doc, setDoc } from '@angular/fire/firestore';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.scss'],
})
export class SignupComponent {
  signupForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private auth: Auth,
    private firestore: Firestore,
    private router: Router
  ) {
    this.signupForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      username: ['', Validators.required],
    });
  }

  isInvalid(controlName: string): boolean {
    const control = this.signupForm.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  async onSignup() {
    if (this.signupForm.valid) {
      const { email, password, username } = this.signupForm.value;

      try {
        const cred = await createUserWithEmailAndPassword(
          this.auth,
          email,
          password
        );
        const uid = cred.user.uid;

        await setDoc(doc(this.firestore, `users/${uid}`), {
          email,
          username,
          role: 'user',
          createdAt: new Date(),
        });

        alert('Account created successfully!');
        this.router.navigate(['/login']);
      } catch (error) {
        console.error('Signup error', error);
        alert('Failed to sign up');
      }
    } else {
      this.signupForm.markAllAsTouched();
    }
  }
}
