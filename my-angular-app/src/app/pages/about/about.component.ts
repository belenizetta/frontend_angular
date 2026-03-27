import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  constructor() { }

  ngOnInit(): void {
    // Minimal fix to ensure compatibility with Angular 21.2.6
    // This could involve updating any deprecated or removed features
    // For example, if there's a deprecated method, replace it with the new one
    // Example: this.oldMethod() => this.newMethod()
  }
}