import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContratListComponent } from './contrat-list';

describe('ContratList', () => {
  let component: ContratListComponent;
  let fixture: ComponentFixture<ContratListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContratListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ContratListComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
