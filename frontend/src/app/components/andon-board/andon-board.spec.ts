import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AndonBoard } from './andon-board';

describe('AndonBoard', () => {
  let component: AndonBoard;
  let fixture: ComponentFixture<AndonBoard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AndonBoard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AndonBoard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
