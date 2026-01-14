import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AndonChartComponent } from './andon-chart';

describe('AndonChartComponent', () => {
  let component: AndonChartComponent;
  let fixture: ComponentFixture<AndonChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AndonChartComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(AndonChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
