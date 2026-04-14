import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PoNotificationService } from '@po-ui/ng-components';
import { PoPageLoginLiterals, PoPageLoginModule } from '@po-ui/ng-templates';
import { LoginRequest } from '../../model/LoginRequest';
import { AuthService } from '../../core/services/auth/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [PoPageLoginModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  customLiterals: PoPageLoginLiterals = {
    loginHint: 'Informe o email cadastrado',
    welcome: 'Boas vindas ao FarmHub!'
  }

  constructor(
    private authService: AuthService,
    private router: Router,
    private poNotification: PoNotificationService
  ) {}

	onLogin(formData: any) {
    if (!formData.login || !formData.password) {
      this.poNotification.warning('Preencha todos os campos corretamente.');
      return;
    }

    const loginData: LoginRequest = {
      email: formData.login.trim(),
      password: formData.password
    };

    this.authService.login(loginData).subscribe({
      next: (res: any) => {
        this.poNotification.success('Login realizado com sucesso!');
        localStorage.setItem('token', res.token);
        this.router.navigate(['/home']);
      },
      error: (err) => {
        const errorMsg = err.status === 401
          ? 'E-mail ou senha inválidos.'
          : 'Sistema indisponível no momento.';

        this.poNotification.error(errorMsg);
      }
    });
  }
}
