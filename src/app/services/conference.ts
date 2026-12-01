import { Injectable } from '@angular/core';
import { Conference } from '../Model/conference';

@Injectable({
  providedIn: 'root'
})
export class ConferenceService {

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

  getConferences(): Conference[] {
    return this.conferences;
  }

}