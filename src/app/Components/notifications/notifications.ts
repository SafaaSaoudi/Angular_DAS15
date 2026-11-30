import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-notifications',
  imports: [],
  templateUrl: './notifications.html',
  styleUrl: './notifications.css',
})
export class Notifications {
  notificationsList= signal([
    { message: 'Une nouvelle conférence est disponible.'},
    { message: 'Sami vous a envoyé une invitation.' },
    { message: 'Votre profil a été mis à jour avec succès.' }
  ]);

  show= signal(false);
  //show = false;
  btnTxt="Afficher les notifications";

  showNotifications() {
    this.show.set(!this.show());
    this.btnTxt = this.show() ? 
    "Masquer les notifications" : 
    "Afficher les notifications";
    //this.show = !this.show;
  }
}
