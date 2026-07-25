import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component'; // <--- Import du composant Contact
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { RhHomeComponent } from './components/rh-home/rh-home';
import { EmployeListComponent } from './components/rh-home/employe-list/employe-list';
import { CongeListComponent } from './components/rh-home/conge-list/conge-list';
import { authGuard } from './guards/auth.guard';
import { ContratListComponent } from './components/rh-home/contrat-list/contrat-list';
import { AbsenceListComponent } from './components/rh-home/absence-list/absence-list';
import { HomeAccComponent } from './components/rh-home/home-acc/home-acc';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'login', component: LoginComponent },
  { 
    path: 'dashboard', 
    component: DashboardComponent, 
    canActivate: [authGuard], 
    data: { role: 'Administrateur' } 
  },
  { 
    path: 'rh-home', 
    component: RhHomeComponent, 
    canActivate: [authGuard], 
    data: { role: 'Responsable RH' },
    children: [ 
      { path: '', component: HomeAccComponent },
      { path: 'employes', component: EmployeListComponent },
      { path: 'conges', component: CongeListComponent },
      { path: 'contrats', component: ContratListComponent}, 
      { path: 'absences', component: AbsenceListComponent }
    ]
  },
  { path: '**', redirectTo: '' }
];