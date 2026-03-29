import { Routes } from '@angular/router';
import { Registry } from '../registry/registry';

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' }, 
    { path: 'home', component: Registry }
];
