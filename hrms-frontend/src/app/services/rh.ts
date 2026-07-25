import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class RhService {
  private url = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  // Helper privé pour générer les headers avec le token
  private getHeaders() {
    const token = localStorage.getItem('token');
    return {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`
      })
    };
  }

  // --- EMPLOYES ---
  getEmployes(search: string = '') {
    let params = new HttpParams();
    if (search) {
      params = params.set('search', search);
    }
    const options = { ...this.getHeaders(), params };
    return this.http.get(`${this.url}/employes`, options);
  }

  addEmploye(emp: any) { 
    return this.http.post(`${this.url}/employes`, emp, this.getHeaders()); 
  }

  updateEmploye(matricule: string, emp: any) { 
    return this.http.put(`${this.url}/employes/${matricule}`, emp, this.getHeaders()); 
  }

  deleteEmploye(matricule: string) { 
    return this.http.delete(`${this.url}/employes/${matricule}`, this.getHeaders()); 
  }

  // --- CONGÉS ---
  getConges() { 
    return this.http.get(`${this.url}/conges`, this.getHeaders()); 
  }

  demanderConge(data: any) { 
    return this.http.post(`${this.url}/conges`, data, this.getHeaders()); 
  }

  updateStatutConge(id: number, statut: string) { 
    return this.http.put(`${this.url}/conges/${id}/statut`, { statut }, this.getHeaders()); 
  }

  // --- CONTRATS ---
  getContrats() { 
    return this.http.get(`${this.url}/contrats`, this.getHeaders()); 
  }

  addContrat(data: any) { 
    return this.http.post(`${this.url}/contrats`, data, this.getHeaders()); 
  }

  deleteContrat(id: number) { 
    return this.http.delete(`${this.url}/contrats/${id}`, this.getHeaders()); 
  }
}