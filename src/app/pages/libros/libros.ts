import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LibrosService, Libro } from '../../services/libros';
import { AuthService } from '../../services/auth';
import { DescuentoPipe } from '../../pipes/descuento-pipe';

@Component({
  selector: 'app-libros',
imports: [CommonModule, DescuentoPipe],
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