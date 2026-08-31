import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private usuarioLogueado = false;

  login(email: string, password: string): boolean {
    if (email === 'usuario@gmail.com' && password === '123456') {
      this.usuarioLogueado = true;
      return true;
    }

    return false;
  }

  logout(): void {
    this.usuarioLogueado = false;
  }

  estaLogueado(): boolean {
    return this.usuarioLogueado;
  }
}