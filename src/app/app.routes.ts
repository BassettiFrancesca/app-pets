import { Routes } from '@angular/router';
import { RegistryComponent } from '../registry/registry.component';

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' }, 
    { path: 'home', component: RegistryComponent }
];
