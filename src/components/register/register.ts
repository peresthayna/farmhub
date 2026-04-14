import { Component } from '@angular/core';
import { PoButtonModule, PoFieldModule } from '@po-ui/ng-components';
import { Router, RouterLink } from "@angular/router";
import { FormsModule } from '@angular/forms';
import { PoNotificationService } from '@po-ui/ng-components';
import { AuthService } from '../../core/services/auth/auth';

@Component({
  selector: 'app-register',
  imports: [PoFieldModule, PoButtonModule, RouterLink, FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  user = {
    name: '',
    email: '',
    password: ''
  };

  constructor(
    private poNotification: PoNotificationService,
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    if (!this.user.name || !this.user.email || !this.user.password) {
      this.poNotification.warning('Preencha todos os campos antes de confirmar.');
      return;
    }

    this.authService.register(this.user).subscribe({
      next: (res: any) => {
        this.poNotification.success('Cadastro realizado com sucesso! Faça seu login.');

        this.router.navigate(['/login']);
      },
      error: (err) => {
        const errorMsg = err.error?.message || 'Erro ao realizar cadastro.';
        this.poNotification.error(errorMsg);
        console.error(err);
      }
    });
  }
}
