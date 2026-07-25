import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-absence-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './absence-list.html'
})
export class AbsenceListComponent implements OnInit {
  absences: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any[]>('http://localhost:5000/api/absences').subscribe(data => {
      this.absences = data;
    });
  }
}