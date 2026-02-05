import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CandidateRecommendComponent } from './candidate-recommend.component';

describe('CandidateRecommendComponent', () => {
  let component: CandidateRecommendComponent;
  let fixture: ComponentFixture<CandidateRecommendComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CandidateRecommendComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CandidateRecommendComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
