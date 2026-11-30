import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Page400Component } from './page400.component';

describe('Page400Component', () => {
  let component: Page400Component;
  let fixture: ComponentFixture<Page400Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Page400Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Page400Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
