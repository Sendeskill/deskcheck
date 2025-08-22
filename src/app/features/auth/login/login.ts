import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../../core/services/auth';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  form: FormGroup;
  recoverForm: FormGroup;
  step: 'login' | 'request' | 'verify' | 'reset' = 'login';
  errorMsg: string | null = null;

  constructor(private fb: FormBuilder, private auth: Auth, private router: Router) {
    this.form = this.fb.group({
      email: ['adm@adm.com', [Validators.required, Validators.email]],
      password: ['123', [Validators.required]]
    });
    this.recoverForm = this.fb.group({
      email: ['adm@adm.com', [Validators.required, Validators.email]],
      code: ['123'],
      newPassword: ['',[Validators.minLength(3)]],
      confirmPassword: ['']
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    const { email, password } = this.form.value;
    const ok = this.auth.login(email, password);
    if (ok) {
      this.router.navigateByUrl('/home');
    }
  }

  goToRecover(): void {
    this.errorMsg = null;
    this.step = 'request';
    this.recoverForm.reset({ email: 'adm@adm.com', code: '123', newPassword: '', confirmPassword: '' });
  }

  requestCode(): void {
    const email = this.recoverForm.get('email')!.value;
    if (!email || this.recoverForm.get('email')!.invalid) { this.errorMsg = 'Informe um e-mail válido.'; return; }
    const ok = this.auth.requestPasswordReset(email);
    if (!ok) { this.errorMsg = 'Email não encontrado'; return; }
    this.errorMsg = null;
    this.step = 'verify';
  }

  verifyCode(): void {
    const email = this.recoverForm.get('email')!.value;
    const code = this.recoverForm.get('code')!.value;
    if (!this.auth.verifyResetCode(email, code)) { this.errorMsg = 'Código inválido'; return; }
    this.errorMsg = null;
    this.step = 'reset';
  }

  saveNewPassword(): void {
    const email = this.recoverForm.get('email')!.value;
    const p1 = this.recoverForm.get('newPassword')!.value;
    const p2 = this.recoverForm.get('confirmPassword')!.value;
    if (!p1 || p1.length < 3) { this.errorMsg = 'Senha muito curta.'; return; }
    if (p1 !== p2) { this.errorMsg = 'As senhas não conferem.'; return; }
    this.errorMsg = null;
    const ok = this.auth.saveNewPassword(email, p1);
    if (ok) {
      this.router.navigateByUrl('/home');
    }
  }
}
