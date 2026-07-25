import { Component, OnInit } from '@angular/core';
import { RhService } from '../../../services/rh';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contrat-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contrat-list.html'
})
export class ContratListComponent implements OnInit {
  contrats: any[] = [];
  contratForm: FormGroup;

  constructor(private rhService: RhService, private fb: FormBuilder) {
    this.contratForm = this.fb.group({
      matricule: ['', Validators.required],
      type: ['CDI', Validators.required],
      date_debut: ['', Validators.required],
      date_fin: [''],
      salaire: ['', Validators.required]
    });
  }

  ngOnInit() { this.loadContrats(); }

  loadContrats() {
    this.rhService.getContrats().subscribe((data: any) => this.contrats = data);
  }

  add() {
    if (this.contratForm.valid) {
      this.rhService.addContrat(this.contratForm.value).subscribe(() => {
        this.loadContrats();
        this.contratForm.reset({ type: 'CDI' });
      });
    }
  }

  delete(id: number) {
    if (confirm("Supprimer ce contrat ?")) {
      this.rhService.deleteContrat(id).subscribe(() => this.loadContrats());
    }
  }
}