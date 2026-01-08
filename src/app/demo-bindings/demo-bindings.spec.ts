
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-demo-bindings',
  standalone: true,
  imports: [CommonModule, FormsModule], // ✅ enables *ngIf/*ngFor and [(ngModel)]
  templateUrl: './demo-bindings.html',
  styleUrls: ['./demo-bindings.css']
})
export class DemoBindingsComponent {
  // Task 1: Interpolation — name + age
  userName = 'Sivadath';
  birthYear = 2000; // change to your actual year if you like
  get currentAge(): number {
    return new Date().getFullYear() - this.birthYear;
  }

  // Task 2: Property binding — image src + button disabled
  profileImageUrl = 'assets/profile.png'; // ensure this file exists or use any URL
  isAttentive = true; // true => button disabled

  // Task 3: ngModel — live message
  liveMessage = '';

  // Task 4: ngModel — Name & Email
  formName = '';
  formEmail = '';
}
