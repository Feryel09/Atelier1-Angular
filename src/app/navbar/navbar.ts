import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ConferenceService } from '../services/conference';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  private conferenceService = inject(ConferenceService);

  logo: string = 'ConferenceHub';

  menuItems = [
    { label: 'Accueil', id: 'accueil' },
    { label: 'Mon profil', id: 'profil' },
    { label: 'Mes amis', id: 'amis' },
    { label: 'Notifications', id: 'notifications' },
    { label: 'Conférences', id: 'conferences' }
  ];

  get nbConferences(): number {
    return this.conferenceService.getConferences().length;
  }

  menuOpen: boolean = false;

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }
}