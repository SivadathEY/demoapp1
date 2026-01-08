
import { Component } from '@angular/core';
import { DemoBindingsComponent } from './demo-bindings/demo-bindings.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DemoBindingsComponent], // ✅ directly import your demo component
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {}
