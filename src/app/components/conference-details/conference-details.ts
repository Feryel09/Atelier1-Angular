
import { Component, input, output } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { Conference } from '../../Model/conference';

@Component({
  selector: 'app-conference-details',
  imports: [DatePipe, UpperCasePipe],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css'
})
export class ConferenceDetails {

  // Input : recevoir la conférence du parent
  conference = input.required<Conference>();

  // Output : envoyer une demande d'inscription au parent
  inscription = output<Conference>();

  // Envoyer la conférence au parent
  register(): void {
    this.inscription.emit(this.conference());
  }
}
