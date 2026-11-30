import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Profil } from './Components/profil/profil';
import { Notifications } from './Components/notifications/notifications';
import { Footer } from './Components/footer/footer';
import { Header } from './Components/header/header';
import { Friends } from './Components/friends/friends';
import { Navbar } from './Components/navbar/navbar';
import { ConferencesList } from './Components/conferences-list/conferences-list';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Footer, Header, Friends, Navbar, Notifications, Profil, ConferencesList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('workshop');
}
