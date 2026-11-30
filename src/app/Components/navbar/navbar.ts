import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  listItems = [
    { name: 'Accueil', link: '/' },
    { name: 'Profil', link: '/about' },
    { name: 'Conferences', link: '/contact' },
    { name: 'Friends', link: '/projects' },
    { name: 'Notifications', link: '/logout' },
    { name: 'Admin', link: '/logout' },
  ];
}
