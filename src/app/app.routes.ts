
import { Routes } from '@angular/router';
import { DemoBindingsComponent } from './demo-bindings/demo-bindings.component';

export const routes: Routes = [
  { path: '', redirectTo: 'demo', pathMatch: 'full' },
  { path: 'demo', component: DemoBindingsComponent },
];
