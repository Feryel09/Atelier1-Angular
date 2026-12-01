
import { Component, input, output, model } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { Conference } from '../../Model/conference';

@Component({
  selector: 'app-conference-details',
  imports: [DatePipe, UpperCasePipe],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css'
})
export class ConferenceDetails {

  // INPUT : recevoir la conférence sélectionnée du parent
  conference = input.required<Conference>();

  // MODEL : partager le nombre de participants avec le parent
  nbParticipants = model.required<number>();

  // OUTPUT : envoyer un événement d'inscription au parent
  inscription = output<Conference>();

  // Inscription à la conférence
  register(): void {

    // Vérifier si la conférence est complète
    if (this.nbParticipants() < this.conference().maxParticipants) {

      // MODEL : modifier le nombre de participants
      this.nbParticipants.update(value => value + 1);

      // OUTPUT : envoyer la notification au parent
      this.inscription.emit(this.conference());
    }
  }
}
