import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageSlide } from './page-slide';

describe('PageSlide', () => {
  let component: PageSlide;
  let fixture: ComponentFixture<PageSlide>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageSlide]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PageSlide);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
