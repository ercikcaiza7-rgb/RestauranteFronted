import { Component, inject, signal, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { MenuApi } from '../../services/menu-api';

@Component({
  selector: 'app-plato-form',
  imports: [ReactiveFormsModule, RouterLink],
  styleUrl: './plato-form.css',
  templateUrl: './plato-form.html',
})
export class PlatoForm implements OnInit {
  private fb = inject(FormBuilder);
  private menuApi = inject(MenuApi);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  id: number | null = Number(this.route.snapshot.paramMap.get('id')) || null;
  error = signal('');
  guardando = signal(false);

  // Cargamos las categorías para el desplegable
  categorias = toSignal(this.menuApi.categorias(), { initialValue: [] });

  form = this.fb.nonNullable.group({
    nombre:      ['', [Validators.required, Validators.maxLength(100)]],
    descripcion: ['', [Validators.maxLength(250)]],
    precio:      [0,  [Validators.required, Validators.min(0.01)]],
    categoriaId: [1,  [Validators.required, Validators.min(1)]],
    disponible:  [true],
  });

  ngOnInit() {
    if (this.id) {
      this.menuApi.obtener(this.id).subscribe({
        next: (plato) => this.form.patchValue(plato),
        error: (err: HttpErrorResponse) => this.error.set(this.obtenerError(err)),
      });
    }
  }

  guardar() {
    if (this.form.invalid) return;

    this.guardando.set(true);
    this.error.set('');
    const datos = this.form.getRawValue();

    const peticion = this.id
      ? this.menuApi.actualizar(this.id, datos)
      : this.menuApi.crear(datos);

    peticion.subscribe({
      next: () => {
        this.guardando.set(false);
        this.router.navigate(['/carta']); // Redirige a tu ruta 'carta'
      },
      error: (err: HttpErrorResponse) => {
        this.guardando.set(false);
        this.error.set(this.obtenerError(err));
      },
    });
  }

  private obtenerError(err: HttpErrorResponse): string {
    return err.error?.message || err.error || 'Ocurrió un error al guardar el plato.';
  }
}
