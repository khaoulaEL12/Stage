import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employe-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employe-list.html'
})
export class EmployeListComponent implements OnInit {
  employes: any[] = [];
  nouveauEmploye = { matricule: '', nom: '', prenom: '' };

  constructor(private http: HttpClient) {}

  ngOnInit() { 
    this.fetchEmployes(); 
  }

  fetchEmployes() {
    this.http.get<any[]>('http://localhost:5000/api/employes').subscribe({
      next: (data) => { this.employes = data; },
      error: (err) => { console.error("Erreur lors de la récupération :", err); }
    });
  }

  addEmploye() {
    if (!this.nouveauEmploye.matricule) {
      alert("Veuillez remplir le matricule");
      return;
    }

    this.http.post('http://localhost:5000/api/employes', this.nouveauEmploye).subscribe({
      next: () => {
        this.fetchEmployes();
        this.nouveauEmploye = { matricule: '', nom: '', prenom: '' };
      },
      error: (err) => {
        console.error("Erreur ajout :", err);
        alert("Erreur lors de l'ajout. Vérifiez votre serveur Flask.");
      }
    });
  }

  deleteEmploye(emp: any) {
    const id = emp.matricule; 
    
    if (!id) {
      console.error("Matricule manquant pour cet employé :", emp);
      return;
    }

    if (confirm('Confirmer la suppression ?')) {
      this.http.delete(`http://localhost:5000/api/employes/${id}`).subscribe({
        next: () => { this.fetchEmployes(); },
        error: (err) => { console.error("Erreur suppression :", err); }
      });
    }
  }

  startEdit(emp: any) {
    const id = emp.matricule;
    if (!id) {
      alert("Erreur : Matricule introuvable.");
      return;
    }

    const nouveauNom = prompt("Entrez le nouveau nom :", emp.nom);
    if (nouveauNom !== null) {
      this.http.put(`http://localhost:5000/api/employes/${id}`, { ...emp, nom: nouveauNom }).subscribe({
        next: () => { this.fetchEmployes(); },
        error: (err) => { console.error("Erreur mise à jour :", err); }
      });
    }
  }
}