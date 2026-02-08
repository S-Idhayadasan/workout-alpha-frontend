import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { UserLogin } from './models/user-login.model';
import { ApiService } from '../../core/services/api.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly TOKEN_KEY = 'access_token';
  private readonly platformId = inject(PLATFORM_ID);

  constructor(private _apiService: ApiService) {}

  private get storage(): Storage | null {
    return isPlatformBrowser(this.platformId) ? localStorage : null;
  }

  doLogin(credential: UserLogin) {
    return this._apiService.post('/login', credential).subscribe((res: any) => {
      this.storage?.setItem(this.TOKEN_KEY, res.token);
    });
  }

  logout() {
    this.storage?.removeItem(this.TOKEN_KEY);
  }

  getToken(): string | null {
    return this.storage?.getItem(this.TOKEN_KEY) ?? null;
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
