import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CongeListComponent } from './conge-list';

describe('CongeList', () => {
  let component: CongeListComponent;
  let fixture: ComponentFixture<CongeListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CongeListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CongeListComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
