import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModelPopUp } from './model-pop-up';

describe('ModelPopUp', () => {
  let component: ModelPopUp;
  let fixture: ComponentFixture<ModelPopUp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModelPopUp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModelPopUp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
