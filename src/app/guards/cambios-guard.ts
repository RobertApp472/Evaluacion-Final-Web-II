import { CanDeactivateFn } from '@angular/router';
import { NuevoLibro } from '../pages/nuevo-libro/nuevo-libro';

export const cambiosGuard: CanDeactivateFn<NuevoLibro> = (component) => {

  if (component.libroForm.dirty) {
    return confirm('¿Está seguro de salir? Tiene cambios sin guardar.');
  }

  return true;
};