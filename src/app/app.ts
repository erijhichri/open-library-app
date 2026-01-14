import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeadBarComponent } from "./components/head-bar/head-bar";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeadBarComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('open-library-app');
}
