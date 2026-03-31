import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  // Minimal fix to ensure compatibility with Angular 21.2.6
  constructor() {
    // No changes needed for this component
  }
}