import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

interface UserRH {
  id: number;
  nom: string;
  email: string;
  role: string;
  actif: boolean;
}

interface Employee {
  id: number;
  nom: string;
  email: string;
  poste: string;
  departement: string;
  statut: 'Actif' | 'Inactif';
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent {
  // Statistiques globales de la plateforme
  totalConges = 14;
  totalContrats = 28;

  // Données des utilisateurs RH
  users: UserRH[] = [
    { id: 1, nom: 'Alice Martin', email: 'alice.rh@fy-computing.com', role: 'Responsable RH', actif: true },
    { id: 2, nom: 'Marc Dupont', email: 'marc.rh@fy-computing.com', role: 'Responsable RH', actif: false }
  ];

  // Données des employés gérés par l'admin
  employees: Employee[] = [
    { id: 101, nom: 'Jean Dupont', email: 'jean.dupont@fy-computing.com', poste: 'Développeur FullStack', departement: 'Tech', statut: 'Actif' },
    { id: 102, nom: 'Sophie Bernard', email: 'sophie.bernard@fy-computing.com', poste: 'Designer UI/UX', departement: 'Design', statut: 'Actif' },
    { id: 103, nom: 'Karim Benjelloun', email: 'karim.b@fy-computing.com', poste: 'Ingénieur DevOps', departement: 'Tech', statut: 'Inactif' }
  ];

  // Gestion de la recherche et des onglets
  searchTerm: string = '';
  activeTab: 'rh' | 'employees' = 'rh';

  // Gestion des modales
  showAddModal = false;
  modalType: 'rh' | 'employee' = 'rh';

  newRh = { nom: '', email: '', role: 'Responsable RH' };
  newEmployee = { nom: '', email: '', poste: '', departement: 'Tech' };

  // Filtrer les employés selon la barre de recherche
  get filteredEmployees() {
    if (!this.searchTerm.trim()) return this.employees;
    return this.employees.filter(e => 
      e.nom.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      e.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      e.poste.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  openAddModal(type: 'rh' | 'employee') {
    this.modalType = type;
    this.showAddModal = true;
  }

  closeAddModal() {
    this.showAddModal = false;
    this.newRh = { nom: '', email: '', role: 'Responsable RH' };
    this.newEmployee = { nom: '', email: '', poste: '', departement: 'Tech' };
  }

  createEntity() {
    if (this.modalType === 'rh') {
      if (this.newRh.nom && this.newRh.email) {
        const id = this.users.length ? Math.max(...this.users.map(u => u.id)) + 1 : 1;
        this.users.push({ id, ...this.newRh, actif: true });
        this.closeAddModal();
      }
    } else {
      if (this.newEmployee.nom && this.newEmployee.email) {
        const id = this.employees.length ? Math.max(...this.employees.map(e => e.id)) + 1 : 101;
        this.employees.push({ id, ...this.newEmployee, statut: 'Actif' });
        this.closeAddModal();
      }
    }
  }

  deleteUser(id: number) {
    if (confirm('Voulez-vous vraiment supprimer cet utilisateur RH ?')) {
      this.users = this.users.filter(u => u.id !== id);
    }
  }

  toggleDeactivateUser(user: UserRH) {
    user.actif = !user.actif;
  }

  deleteEmployee(id: number) {
    if (confirm('Voulez-vous vraiment supprimer cet employé ?')) {
      this.employees = this.employees.filter(e => e.id !== id);
    }
  }

  toggleEmployeeStatus(emp: Employee) {
    emp.statut = emp.statut === 'Actif' ? 'Inactif' : 'Actif';
  }
}