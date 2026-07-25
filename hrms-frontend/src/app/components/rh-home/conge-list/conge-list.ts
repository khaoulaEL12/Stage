import { Component, OnInit } from '@angular/core';
import { RhService } from '../../../services/rh';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-conge-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './conge-list.html'
})
export class CongeListComponent implements OnInit {
  conges: any[] = [];

  constructor(private rhService: RhService) {}

  ngOnInit() { 
    this.loadConges(); 
  }

  loadConges() {
    this.rhService.getConges().subscribe({
      next: (data: any) => { 
        this.conges = data; 
      },
      error: (err) => {
        console.error("Erreur lors du chargement des congés :", err);
      }
    });
  }

  valider(id: number) {
    this.rhService.updateStatutConge(id, 'Validé').subscribe({
      next: () => { 
        this.loadConges(); 
      },
      error: (err) => {
        console.error("Erreur lors de la validation :", err);
      }
    });
  }

  refuser(id: number) {
    this.rhService.updateStatutConge(id, 'Refusé').subscribe({
      next: () => { 
        this.loadConges(); 
      },
      error: (err) => {
        console.error("Erreur lors du refus :", err);
      }
    });
  }
}