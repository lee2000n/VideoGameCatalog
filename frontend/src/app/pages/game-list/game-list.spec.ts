import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';

import { GameListComponent } from './game-list';
import { VideoGameService } from '../../services/video-game.service';

describe('GameListComponent', () => {
  let component: GameListComponent;
  let fixture: ComponentFixture<GameListComponent>;

  const mockGames = [
    {
      id: 1,
      title: 'Elden Ring',
      genre: 'Action RPG',
      publisher: 'Bandai Namco Entertainment',
      releaseYear: 2022,
      description: 'Test description'
    }
  ];

  const videoGameServiceMock = {
    getAll: jasmine.createSpy('getAll')
  };

  beforeEach(async () => {
    videoGameServiceMock.getAll.calls.reset();

    await TestBed.configureTestingModule({
      imports: [GameListComponent],
      providers: [
        { provide: VideoGameService, useValue: videoGameServiceMock },
        provideRouter([])
      ]
    }).compileComponents();
  });

  function createComponent(): void {
    fixture = TestBed.createComponent(GameListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }

  it('should create the component', () => {
    videoGameServiceMock.getAll.and.returnValue(of(mockGames));

    createComponent();

    expect(component).toBeTruthy();
  });

  it('should load video games', () => {
    videoGameServiceMock.getAll.and.returnValue(of(mockGames));

    createComponent();

    expect(videoGameServiceMock.getAll).toHaveBeenCalled();
    expect(component.games.length).toBe(1);
    expect(component.games[0].title).toBe('Elden Ring');
    expect(component.isLoading).toBeFalse();
    expect(component.errorMessage).toBe('');
  });

  it('should show error message when loading video games fails', () => {
    videoGameServiceMock.getAll.and.returnValue(
      throwError(() => new Error('API error'))
    );

    createComponent();

    expect(component.games.length).toBe(0);
    expect(component.isLoading).toBeFalse();
    expect(component.errorMessage).toBe('Unable to load video games. Please make sure the API is running.');
  });
});