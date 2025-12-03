import { Routes } from '@angular/router';
import { ServicioList } from './components/servicio-list/servicio-list';
import { ServicioForm } from './components/servicio-form/servicio-form';

export const routes: Routes = [
  { path: '', redirectTo: '/servicios', pathMatch: 'full' },
  { path: 'servicios', component: ServicioList },
  { path: 'servicios/nuevo', component: ServicioForm },
  { path: 'servicios/editar/:codigo', component: ServicioForm },
  { path: '**', redirectTo: '/servicios' }
];
