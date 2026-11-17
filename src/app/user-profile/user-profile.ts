import { Component } from '@angular/core';

@Component({
  selector: 'app-user-profile',
  imports: [],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css'
})
export class UserProfile {

  user = {
    name: 'Feryel Hajji',
    email: 'feryel@example.com',
    role: 'Étudiante',
    initials: 'FH'
  };

}