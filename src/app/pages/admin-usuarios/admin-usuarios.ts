import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  UsuarioAdmin,
  UsuariosApi,
} from '../../services/usuarios-api';

@Component({
  standalone: true,
  selector: 'app-admin-usuarios',
  imports: [FormsModule],
  templateUrl: './admin-usuarios.html',
  styleUrl: './admin-usuarios.css',
})
export class AdminUsuarios implements OnInit {
  private usuariosApi = inject(UsuariosApi);

  readonly roles = ['Cliente', 'Mesero', 'Cocina', 'Administrador'];
  usuarios = signal<UsuarioAdmin[]>([]);
  nombre = signal('');
  correo = signal('');
  rol = signal('Cliente');
  password = signal('');
  mostrarPassword = signal(false);
  usuarioEditando = signal<UsuarioAdmin | null>(null);
  usuarioEstado = signal<UsuarioAdmin | null>(null);
  cargando = signal(true);
  guardando = signal(false);
  guardandoEstado = signal(false);
  error = signal('');
  mensajeExito = signal('');

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.cargando.set(true);
    this.error.set('');

    this.usuariosApi.listar().subscribe({
      next: (usuarios) => {
        this.usuarios.set(usuarios);
        this.cargando.set(false);
      },
      error: (err: Error) => {
        this.error.set(err.message);
        this.cargando.set(false);
      },
    });
  }

  guardar() {
    const nombre = this.nombre().trim();
    const correo = this.correo().trim();
    const rol = this.rol();
    const password = this.password();
    const editando = this.usuarioEditando();

    if (!nombre || !correo || !rol) {
      this.error.set('Nombre, correo y rol son obligatorios.');
      return;
    }

    if (!correo.includes('@')) {
      this.error.set('Ingresa un correo electrónico válido.');
      return;
    }

    if ((!editando && password.length < 8) || (password && password.length < 8)) {
      this.error.set('La contraseña debe tener al menos 8 caracteres.');
      return;
    }

    this.guardando.set(true);
    this.error.set('');
    this.mensajeExito.set('');

    const peticion = editando
      ? this.usuariosApi.actualizar(editando.id, {
          nombre,
          correo,
          rol,
          activo: editando.activo,
          password: password || null,
        })
      : this.usuariosApi.crear({ nombre, correo, password, rol });

    peticion.subscribe({
      next: () => {
        if (editando) {
          this.usuarios.update((lista) =>
            lista.map((usuario) =>
              usuario.id === editando.id
                ? { ...usuario, nombre, correo, rol }
                : usuario
            )
          );
        } else {
          this.cargar();
        }

        this.guardando.set(false);
        this.resetearFormulario();
        this.mensajeExito.set(
          editando
            ? `El usuario "${nombre}" fue actualizado.`
            : `El usuario "${nombre}" fue creado.`
        );
      },
      error: (err: Error) => {
        this.error.set(err.message);
        this.guardando.set(false);
      },
    });
  }

  editar(usuario: UsuarioAdmin) {
    this.usuarioEditando.set(usuario);
    this.nombre.set(usuario.nombre);
    this.correo.set(usuario.correo);
    this.rol.set(usuario.rol);
    this.password.set('');
    this.mostrarPassword.set(false);
    this.error.set('');
    this.mensajeExito.set('');
  }

  cancelarEdicion() {
    this.resetearFormulario();
    this.error.set('');
  }

  togglePassword() {
    this.mostrarPassword.update((visible) => !visible);
  }

  pedirConfirmacionEstado(usuario: UsuarioAdmin) {
    this.usuarioEstado.set(usuario);
    this.error.set('');
    this.mensajeExito.set('');
  }

  cancelarCambioEstado() {
    this.usuarioEstado.set(null);
  }

  confirmarCambioEstado() {
    const usuario = this.usuarioEstado();
    if (!usuario) return;

    const activo = !usuario.activo;
    this.guardandoEstado.set(true);
    this.error.set('');
    this.mensajeExito.set('');

    this.usuariosApi.cambiarEstado(usuario.id, activo).subscribe({
      next: () => {
        this.usuarios.update((lista) =>
          lista.map((item) =>
            item.id === usuario.id ? { ...item, activo } : item
          )
        );
        this.guardandoEstado.set(false);
        this.usuarioEstado.set(null);
        this.mensajeExito.set(
          `El usuario "${usuario.nombre}" fue ${activo ? 'activado' : 'desactivado'}`
        );
      },
      error: (err: Error) => {
        this.error.set(err.message);
        this.guardandoEstado.set(false);
        this.usuarioEstado.set(null);
      },
    });
  }

  private resetearFormulario() {
    this.usuarioEditando.set(null);
    this.nombre.set('');
    this.correo.set('');
    this.rol.set('Cliente');
    this.password.set('');
    this.mostrarPassword.set(false);
  }
}
