import { Component, inject } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Conference } from '../../Model/conference';
import { ConferenceService } from '../../services/conference';
import { ConferenceDetails } from '../conference-details/conference-details';

@Component({
  selector: 'app-conference-list',
  imports: [DatePipe, UpperCasePipe, FormsModule, ConferenceDetails],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css'
})
export class ConferenceList {

  // Injection de dépendance avec inject()
  private conferenceService = inject(ConferenceService);

  searchText: string = '';

  selectedConference: Conference | null = null;

  // Récupération des conférences depuis le service
  conferences: Conference[] = this.conferenceService.getConferences();

  // Filtrer les conférences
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

  // Recevoir l'événement d'inscription du composant enfant
  register(conference: Conference): void {
    alert('Inscription réussie à la conférence : ' + conference.title);
  }

}