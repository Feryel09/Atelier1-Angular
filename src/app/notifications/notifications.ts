import { Component } from '@angular/core';

@Component({
  selector: 'app-notifications',
  imports: [],
  templateUrl: './notifications.html',
  styleUrl: './notifications.css'
})
export class Notifications {
  showNotifications: boolean = true;

  notifications = [
    { id: 1, message: 'Une nouvelle conférence est disponible.' },
    { id: 2, message: 'Votre inscription a été confirmée.' },
    { id: 3, message: 'Une conférence approche bientôt.' }
  ];

  toggleNotifications(): void {
    this.showNotifications = !this.showNotifications;
  }
}