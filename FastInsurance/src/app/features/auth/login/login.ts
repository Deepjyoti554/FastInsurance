import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Auth } from '../../../core/services/auth';
import { User } from '../../../core/models/user';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  authService = inject(Auth);
  router = inject(Router);

  loginForm: FormGroup = new FormGroup({
    email: new FormControl(''),
    password: new FormControl('')
  })

  users: User[] = [];

  onLogin() {
    debugger;
    this.authService.getAllUsers().subscribe({
      next: (response: User[]) => {
        this.users = response;
        console.log("Users", this.users);
        const email = this.loginForm.get('email')?.value;
        const password = this.loginForm.get('password')?.value;
        const user = this.users.find(
          x => x.email === email && x.password === password
        );
        if (user) {
          alert("Login Successful");
          if (user?.role === "Customer") {
            this.router.navigate(['/customer'])
          }
          else if (user?.role === "Insurer") {
            this.router.navigate(['/insurer']);
          }
        }
        else {
          alert("You don't have an account");
        }
      },

      error: (Error) => {
        alert("Login Failed")
      }
    });
  }
}
