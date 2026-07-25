import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RhHomeComponent } from './rh-home';

describe('RhHome', () => {
  let component: RhHomeComponent;
  let fixture: ComponentFixture<RhHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RhHomeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RhHomeComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
