import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConferencesList } from './conferences-list';

describe('ConferencesList', () => {
  let component: ConferencesList;
  let fixture: ComponentFixture<ConferencesList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConferencesList],
    }).compileComponents();

    fixture = TestBed.createComponent(ConferencesList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
