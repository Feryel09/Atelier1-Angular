
import { Component } from '@angular/core';
import { DatePipe, UpperCasePipe, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../Model/conference';
import { ConferenceDetails } from '../conference-details/conference-details';

@Component({
  selector: 'app-conference-list',
  imports: [DatePipe, UpperCasePipe, FormsModule, NgClass, ConferenceDetails],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css'
})
export class ConferenceList {

  searchText: string = '';

  // Conférence sélectionnée pour afficher les détails
  selectedConference: Conference | null = null;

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

  // Recherche des conférences à venir
  get filteredConferences(): Conference[] {
    const today = new Date();

    return this.conferences.filter(conference =>
      conference.title.toLowerCase().includes(this.searchText.toLowerCase()) &&
      conference.date > today
    );
  }

  // Sélectionner une conférence
  showDetails(conference: Conference): void {
    this.selectedConference = conference;
  }

  // Inscription à une conférence (événement reçu du fils)
  register(conference: Conference): void {
    if (conference.nbParticipants < conference.maxParticipants) {
      conference.nbParticipants++;
      alert('Inscription réussie !');
    } else {
      alert('Désolé, cette conférence est complète.');
    }
  }

}
