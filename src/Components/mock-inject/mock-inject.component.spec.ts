import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MockInjectComponent } from './mock-inject.component';

describe('MockInjectComponent', () => {
  let component: MockInjectComponent;
  let fixture: ComponentFixture<MockInjectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MockInjectComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MockInjectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
