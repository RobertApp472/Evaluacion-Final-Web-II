import { Injectable } from '@angular/core';

export interface Libro {
  titulo: string;
  autor: string;
  anio: number;
  precio: number;
}

@Injectable({
  providedIn: 'root'
})
export class LibrosService {

  private libros: Libro[] = [
    {
      titulo: 'El Principito',
      autor: 'Antoine de Saint-Exupéry',
      anio: 1943,
      precio: 12.50
    },
    {
      titulo: 'Cien años de soledad',
      autor: 'Gabriel García Márquez',
      anio: 1967,
      precio: 18.99
    },
    {
      titulo: 'Don Quijote de la Mancha',
      autor: 'Miguel de Cervantes',
      anio: 1605,
      precio: 20.00
    }
  ];

  obtenerLibros(): Libro[] {
    return this.libros;
  }

  agregarLibro(libro: Libro): void {
    this.libros.push(libro);
  }
}