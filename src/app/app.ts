import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './Components/footer/footer';
import { Header } from './Components/header/header';
import { Navbar } from './Components/navbar/navbar';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Footer, Header, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('workshop');
}
