import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Ficha } from './ficha/ficha';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Ficha],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('avaliativo_formulario');
}
