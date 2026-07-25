import { Component } from '@angular/core';
import { RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-rh-home',
  standalone: true,
  imports: [RouterLink, RouterOutlet, RouterLinkActive, CommonModule],
  templateUrl: './rh-home.html',
  styleUrls: ['./rh-home.css'] // Assure-toi que le nom correspond à ton fichier css
})
export class RhHomeComponent {
  // Ton code logique ici si nécessaire
}