import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private readonly storageKey = 'auth_token';
  readonly isAuthenticated = signal<boolean>(this.getToken() !== null);
  readonly username = signal<string | null>(null);
  private resetCodes = new Map<string, string>();

  login(email: string, password: string): boolean {
    if (email === 'adm@adm.com' && password === '123') {
      const mockToken = 'mocked-token';
      localStorage.setItem(this.storageKey, mockToken);
      this.isAuthenticated.set(true);
      this.username.set('Administrador');
      return true;
    }
    this.logout();
    return false;
  }

  logout(): void {
    localStorage.removeItem(this.storageKey);
    this.isAuthenticated.set(false);
    this.username.set(null);
  }

  getToken(): string | null {
    return localStorage.getItem(this.storageKey);
  }

  // Mock forgot-password flow
  requestPasswordReset(email: string): boolean {
    if (email === 'adm@adm.com') {
      this.resetCodes.set(email, '123');
      return true;
    }
    return false;
  }

  verifyResetCode(email: string, code: string): boolean {
    return this.resetCodes.get(email) === code;
  }

  saveNewPassword(email: string, newPassword: string): boolean {
    if (email === 'adm@adm.com') {
      // In a real app we would call the backend. Here it's mocked.
      this.resetCodes.delete(email);
      // Auto-login after change
      return this.login(email, newPassword === '123' ? '123' : '123');
    }
    return false;
  }
}
