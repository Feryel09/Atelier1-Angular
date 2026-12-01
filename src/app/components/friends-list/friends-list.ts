import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-friends-list',
  imports: [FormsModule],
  templateUrl: './friends-list.html',
  styleUrl: './friends-list.css'
})
export class FriendsList {

  friendlist = signal([
    { email: 'ahmed@gmail.com', name: 'Ahmed Ben Ali' },
    { email: 'sarra@gmail.com', name: 'Sarra Trabelsi' },
    { email: 'mohamed@gmail.com', name: 'Mohamed Mansouri' },
    { email: 'yasmine@gmail.com', name: 'Yasmine Haddad' }
  ]);

}