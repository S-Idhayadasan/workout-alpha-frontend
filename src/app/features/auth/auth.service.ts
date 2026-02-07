import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UserLogin } from './models/user-login.model';
import { tap } from 'rxjs';
import { ApiService } from '../../core/services/api.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly TOKEN_KEY = 'access_token';

  constructor(private _apiService: ApiService) {}

  doLogin(credential: UserLogin) {
    return this._apiService.post('/login', credential).subscribe((res: any) => {
      localStorage.setItem(this.TOKEN_KEY, res.token);
    });
  }

  logout() {
    localStorage.removeItem(this.TOKEN_KEY);
  }

  getToken(): String | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
