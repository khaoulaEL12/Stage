import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AbsenceListComponent } from './absence-list';

describe('AbsenceList', () => {
  let component: AbsenceListComponent;
  let fixture: ComponentFixture<AbsenceListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AbsenceListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AbsenceListComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
