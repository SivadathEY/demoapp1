
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-demo-bindings',
  standalone: true,
  imports: [CommonModule, FormsModule], // ✅ for ngModel
  templateUrl: './demo-bindings.html',
  styleUrls: ['./demo-bindings.css'] // ✅ plural
})
export class DemoBindingsComponent {
  // Task 1: Interpolation
  userName = 'Sivadath';
  birthYear = 2000;
  get currentAge(): number {
    return new Date().getFullYear() - this.birthYear;
  }

  // Task 2: Property binding
  profileImageUrl = 'https://via.placeholder.com/160'; // or 'assets/profile.png'
  isAttentive = true;

  // Task 3: ngModel
  liveMessage = '';

  // Task 4: ngModel
  formName = '';
  formEmail = '';
}
