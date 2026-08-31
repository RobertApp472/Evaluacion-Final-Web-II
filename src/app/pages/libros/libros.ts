import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LibrosService, Libro } from '../../services/libros';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-libros',
  imports: [CommonModule],
  templateUrl: './libros.html',
  styleUrl: './libros.css'
})
export class Libros {

  libros: Libro[] = [];

  constructor(
    private librosService: LibrosService,
    private authService: AuthService,
    private router: Router
  ) {
    this.libros = this.librosService.obtenerLibros();
  }

  cerrarSesion(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  nuevoLibro(): void {
    this.router.navigate(['/nuevo-libro']);
  }
}