
import { Component } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Conference {
  id: number;
  title: string;
  description: string;
  date: Date;
  place: string;
  maxParticipants: number;
  nbParticipants: number;
}

@Component({
  selector: 'app-conference-list',
  imports: [DatePipe, UpperCasePipe, FormsModule],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css'
})
export class ConferenceList {

  searchText: string = '';

  conferences: Conference[] = [
    {
      id: 1,
      title: 'Angular Workshop',
      description: 'Découvrir Angular et ses fonctionnalités.',
      date: new Date('2026-12-10'),
      place: 'Tunis',
      maxParticipants: 50,
      nbParticipants: 35
    },
    {
      id: 2,
      title: 'Data Science Conference',
      description: 'Les nouvelles tendances de la Data Science.',
      date: new Date('2026-12-15'),
      place: 'Sousse',
      maxParticipants: 30,
      nbParticipants: 25
    },
    {
      id: 3,
      title: 'Cloud Computing',
      description: 'Introduction au Cloud et aux architectures modernes.',
      date: new Date('2026-12-20'),
      place: 'Ariana',
      maxParticipants: 40,
      nbParticipants: 40
    }
  ];

  get filteredConferences(): Conference[] {
    return this.conferences.filter(conference =>
      conference.title.toLowerCase().includes(this.searchText.toLowerCase())
      && conference.date >= new Date()
    );
  }

  remainingSeats(conference: Conference): number {
    return conference.maxParticipants - conference.nbParticipants;
  }

  register(conference: Conference): void {
    if (this.remainingSeats(conference) > 0) {
      conference.nbParticipants++;
    }
  }

}
