import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ResultPopup } from './result-popup';

describe('ResultPopup', () => {
  let component: ResultPopup;
  let fixture: ComponentFixture<ResultPopup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResultPopup],
    }).compileComponents();

    fixture = TestBed.createComponent(ResultPopup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
