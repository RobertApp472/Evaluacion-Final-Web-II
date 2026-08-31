import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LibrosService, Libro } from '../../services/libros';

@Component({
  selector: 'app-nuevo-libro',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './nuevo-libro.html',
  styleUrl: './nuevo-libro.css'
})
export class NuevoLibro {

  libroForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private librosService: LibrosService,
    private router: Router
  ) {
    this.libroForm = this.fb.group({
      titulo: ['', [Validators.required, Validators.minLength(3)]],
      autor: ['', Validators.required],
      anio: ['', [Validators.required, Validators.pattern('^[0-9]+$'), Validators.min(1901)]],
      precio: ['', [Validators.required, Validators.min(0.01)]]
    });
  }

  guardarLibro(): void {

    if (this.libroForm.invalid) {
      this.libroForm.markAllAsTouched();
      return;
    }

    const libro: Libro = {
      titulo: this.libroForm.value.titulo,
      autor: this.libroForm.value.autor,
      anio: Number(this.libroForm.value.anio),
      precio: Number(this.libroForm.value.precio)
    };

    this.librosService.agregarLibro(libro);

    this.router.navigate(['/libros']);
  }

  cancelar(): void {
    this.router.navigate(['/libros']);
  }
}