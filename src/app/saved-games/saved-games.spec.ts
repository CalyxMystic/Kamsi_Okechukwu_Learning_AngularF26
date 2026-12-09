import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SavedGames } from './saved-games';

describe('SavedGames', () => {
  let component: SavedGames;
  let fixture: ComponentFixture<SavedGames>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SavedGames],
    }).compileComponents();

    fixture = TestBed.createComponent(SavedGames);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
