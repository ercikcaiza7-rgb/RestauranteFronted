import { Routes } from '@angular/router';
import { Inicio } from './inicio';
import { CartaP } from './carta-p/carta-p';
import { Pedido } from './pedido/pedido';
import { Categorias } from './categorias/categorias';
import { Reporte } from './reporte/reporte';
import { Login } from './login/login';
import { rolGuard } from './guards/rol.guard';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'carta', component: CartaP },
  { path: 'pedido', component: Pedido },
  { path: 'categorias', component: Categorias },
  { path: 'login', component: Login },
  {
    path: 'reporte',
    component: Reporte,
    canActivate: [rolGuard(['Administrador'])],
  },
];
