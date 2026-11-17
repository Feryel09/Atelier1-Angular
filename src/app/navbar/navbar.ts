import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  logo: string = 'ConferenceHub';

  menuItems = [
    { label: 'Accueil', id: 'accueil' },
    { label: 'Mon profil', id: 'profil' },
    { label: 'Mes amis', id: 'amis' },
    { label: 'Notifications', id: 'notifications' },
    { label: 'Conférences', id: 'conferences' }
  ];

  navigate(id: string) {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth'
    });
  }

}
