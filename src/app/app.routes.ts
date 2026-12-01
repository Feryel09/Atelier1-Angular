import { Routes } from '@angular/router';

import { Header } from './components/header/header';
import { UserProfile } from './user-profile/user-profile';
import { FriendsList } from './components/friends-list/friends-list';
import { Notifications } from './notifications/notifications';
import { ConferenceList } from './components/conference-list/conference-list';
import { ErrorPage } from './components/error-page/error-page';

export const routes: Routes = [

  { path: 'accueil', component: Header },

  { path: 'profil', component: UserProfile },

  { path: 'amis', component: FriendsList },

  { path: 'notifications', component: Notifications },

  { path: 'conferences', component: ConferenceList },

  // Afficher les conférences par défaut
  { path: '', redirectTo: 'conferences', pathMatch: 'full' },

  // Afficher la page 404 si la route est inconnue
  { path: '**', component: ErrorPage }

];