import { Component, inject } from '@angular/core';
import { Confservice } from '../../Services/confservice';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  confserv= inject(Confservice);
  long= this.confserv.conferences.length;

  listItems = [
    { name: 'Accueil', link: '/' },
    { name: 'Profil', link: '/profile' },
    { name: 'Conferences', link: '/confs' },
    { name: 'Friends', link: '/friends' },
    { name: 'Notifications', link: '/notif' },
    { name: 'Admin', link: '/logout' },
  ];
}
