import { Component, signal } from '@angular/core';
import { Auth } from '../../core/services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-layout',
  standalone: false,
  templateUrl: './layout.html',
  styleUrl: './layout.scss'
})
export class Layout {
  constructor(private auth: Auth, private router: Router) {}
  username = () => this.auth.username() ?? 'Usuário';
  isCollapsed = signal<boolean>(false);

  toggleCollapsed(): void {
    this.isCollapsed.update(v => !v);
  }

  onLogout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}
