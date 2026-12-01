import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Header } from './components/header/header';
import { UserProfile } from './user-profile/user-profile';
import { FriendsList } from './components/friends-list/friends-list';
import { Notifications } from './notifications/notifications';
import { ConferenceList } from './components/conference-list/conference-list';
import { Footer } from './components/footer/footer';
@Component({
  selector: 'app-root',
 imports: [RouterOutlet, Navbar, Header, UserProfile, FriendsList, Notifications,ConferenceList,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Atelier1');
}