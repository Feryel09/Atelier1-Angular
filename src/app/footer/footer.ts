import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {

  platformName: string = 'ConferenceHub';

  description: string =
    'Votre plateforme pour découvrir et partager des conférences.';

  year: number = 2026;

  links = [
    'Accueil',
    'Conférences',
    'Contact'
  ];

}