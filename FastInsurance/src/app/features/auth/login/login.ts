import { Component, inject } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Auth } from '../../../core/services/auth';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  authService = inject(Auth);

  loginForm: FormGroup = new FormGroup({
    email: new FormControl(''),
    password: new FormControl('')
  })

  onLogin() {
    this.authService.authorizeUser(this.loginForm);
  }
}
