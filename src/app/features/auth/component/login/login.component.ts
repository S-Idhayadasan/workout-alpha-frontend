import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { PrimengModule } from '../../../../@shared/primeng/primeng.module';
import { AuthService } from '../../auth.service';
import { UserLogin } from '../../models/user-login.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [PrimengModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  loginForm!: FormGroup;

  loginRequestModel: UserLogin = {
    username: '',
    email: '',
    password: '',
  };

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.mapToObj();
      this.authService.doLogin(this.loginRequestModel);
      if (this.authService.isLoggedIn()) {
        this.router.navigate(['features/generate']);
      }
    } else {
      this.loginForm.markAllAsTouched();
    }
  }

  mapToObj() {
    const v = this.loginForm.value;
    this.loginRequestModel = {
      username: v.username,
      email: v.email,
      password: v.password,
    };
  }

  // Easy access getter
  get f() {
    return this.loginForm.controls;
  }
}
