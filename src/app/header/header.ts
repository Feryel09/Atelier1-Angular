import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})

export class Header {
  title: string = 'ConferenceHub';
  description: string = 'Découvrez, participez et partagez des conférences inspirantes.';
}