import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChartPopup } from './chart-popup';

describe('ChartPopup', () => {
  let component: ChartPopup;
  let fixture: ComponentFixture<ChartPopup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChartPopup]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChartPopup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
