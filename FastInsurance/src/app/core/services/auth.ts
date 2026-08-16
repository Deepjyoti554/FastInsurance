import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { User } from '../models/user';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  http = inject(HttpClient);

  url: string = "https://localhost:7234/api/User/GetUsers";

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.url);
  }
}
