import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetFields } from './get-fields';

describe('GetFields', () => {
  let component: GetFields;
  let fixture: ComponentFixture<GetFields>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetFields]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetFields);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
