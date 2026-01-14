import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AndonForm } from './andon-form';

describe('AndonForm', () => {
  let component: AndonForm;
  let fixture: ComponentFixture<AndonForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AndonForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AndonForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
