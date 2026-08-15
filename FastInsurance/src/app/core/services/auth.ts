import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  http = inject(HttpClient);

  authorizeUser(user: any) {
    this.http.post<any>("", user).subscribe({
      next: (response) => {
        alert("Login Successful")
      },

      error: (error) => {
        alert(error)
      }
    })
  }
}
