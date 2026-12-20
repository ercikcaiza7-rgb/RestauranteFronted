import { Routes } from '@angular/router';
import { Inicio } from './inicio';
import { CartaP } from './carta-p/carta-p';
import { Pedido } from './pedido/pedido';
import { Categorias } from './categorias/categorias';
import { Reporte } from './reporte/reporte';
import { Login } from './login/login';
import { PlatoForm } from './pages/plato-form/plato-form';
import { Mesero } from './pages/mesero/mesero';
import { Cocina } from './pages/cocina/cocina';
import { SinPermiso } from './pages/sin-permiso/sin-permiso';
import { rolGuard } from './guards/rol.guard';
import { authGuard } from './guards/auth.guard';
import { AdminPlatos } from './pages/admin-platos/admin-platos';
import { Registro } from './registro/registro';
import { AdminMesas } from './pages/admin-mesas/admin-mesas';
import { AdminCategorias } from './pages/admin-categorias/admin-categorias';
import { AdminUsuarios } from './pages/admin-usuarios/admin-usuarios';
import { Historia } from './pages/historia/historia';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'carta', component: CartaP },
  { path: 'pedido', component: Pedido },
  { path: 'categorias', component: Categorias },
  { path: 'login', component: Login },
  { path: 'registro', component: Registro },
  { path: 'historia', component: Historia },

  // Ruta /panel pedida en la rúbrica
  {
    path: 'panel',
    component: Inicio,
    canActivate: [authGuard],
  },

  // Rutas por rol con authGuard + rolGuard
  {
    path: 'mesero',
    component: Mesero,
    canActivate: [authGuard, rolGuard],
    data: { roles: ['Mesero', 'Administrador'] },
  },
  {
    path: 'cocina',
    component: Cocina,
    canActivate: [authGuard, rolGuard],
    data: { roles: ['Cocina', 'Administrador'] },
  },
  {
    path: 'sin-permiso',
    component: SinPermiso,
  },
  {
    path: 'reporte',
    component: Reporte,
    canActivate: [authGuard, rolGuard],
    data: { roles: ['Administrador'] },
  },
  {
    path: 'plato/nuevo',
    component: PlatoForm,
    canActivate: [authGuard, rolGuard],
    data: { roles: ['Administrador'] },
  },
  {
    path: 'plato/editar/:id',
    component: PlatoForm,
    canActivate: [authGuard, rolGuard],
    data: { roles: ['Administrador'] },
  },
  {
    path: 'admin/platos',
    component: AdminPlatos,
    canActivate: [authGuard, rolGuard],
    data: { roles: ['Administrador'] },
  },
  {
    path: 'admin/platos/nuevo',
    component: PlatoForm,
    canActivate: [authGuard, rolGuard],
    data: { roles: ['Administrador'] },
  },
  {
    path: 'admin/platos/:id',
    component: PlatoForm,
    canActivate: [authGuard, rolGuard],
    data: { roles: ['Administrador'] },
  },
  {
    path: 'admin/mesas',
    component: AdminMesas,
    canActivate: [authGuard, rolGuard],
    data: { roles: ['Administrador'] },
  },
  {
    path: 'admin/categorias',
    component: AdminCategorias,
    canActivate: [authGuard, rolGuard],
    data: { roles: ['Administrador'] },
  },
  {
    path: 'admin/usuarios',
    component: AdminUsuarios,
    canActivate: [authGuard, rolGuard],
    data: { roles: ['Administrador'] },
  },

  // Siempre al final: cualquier ruta que no exista vuelve al inicio
  { path: '**', redirectTo: '' },
];
