import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserApp } from './components/user-app';

@Component({
  selector: 'app-root',
  imports: [UserApp],
  templateUrl: './app.html'
})
export class App {
  protected readonly title = signal('user-app');
}
