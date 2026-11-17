import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-friends-list',
  imports: [FormsModule],
  templateUrl: './friends-list.html',
  styleUrl: './friends-list.css'
})

 export class FriendsList {

  friends = [
    { id: 1, name: 'Ahmed' },
    { id: 2, name: 'Sarra' },
    { id: 3, name: 'Mohamed' },
    { id: 4, name: 'Yasmine' }
  ];

  selectedFriend: string = '';

}