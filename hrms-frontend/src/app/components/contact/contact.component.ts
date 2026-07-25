import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './contact.component.html'
})
export class ContactComponent {
  // Optionnel : méthode pour gérer l'envoi du formulaire
  onSubmit(event: Event) {
    event.preventDefault();
    alert('Message envoyé avec succès ! FY Computing vous remerciera de votre intérêt.');
  }
}