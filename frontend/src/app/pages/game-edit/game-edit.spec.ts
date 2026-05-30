import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter, Router } from '@angular/router';
import { of, throwError } from 'rxjs';

import { GameEditComponent } from './game-edit';
import { VideoGameService } from '../../services/video-game.service';

describe('GameEditComponent', () => {
  let component: GameEditComponent;
  let fixture: ComponentFixture<GameEditComponent>;
  let router: Router;

  const mockGame = {
    id: 1,
    title: 'Elden Ring',
    genre: 'Action RPG',
    publisher: 'Bandai Namco Entertainment',
    releaseYear: 2022,
    description: 'Test description'
  };

  const videoGameServiceMock = {
    getById: jasmine.createSpy('getById'),
    update: jasmine.createSpy('update')
  };

  beforeEach(async () => {
    videoGameServiceMock.getById.calls.reset();
    videoGameServiceMock.update.calls.reset();

    await TestBed.configureTestingModule({
      imports: [GameEditComponent],
      providers: [
        { provide: VideoGameService, useValue: videoGameServiceMock },
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: (key: string) => key === 'id' ? '1' : null
              }
            }
          }
        }
      ]
    }).compileComponents();

    router = TestBed.inject(Router);
    spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));
  });

  function createComponent(): void {
    fixture = TestBed.createComponent(GameEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }

  it('should create the component', () => {
    videoGameServiceMock.getById.and.returnValue(of(mockGame));

    createComponent();

    expect(component).toBeTruthy();
  });

  it('should load selected video game', () => {
    videoGameServiceMock.getById.and.returnValue(of(mockGame));

    createComponent();

    expect(videoGameServiceMock.getById).toHaveBeenCalledWith(1);
    expect(component.form.value.title).toBe('Elden Ring');
    expect(component.form.value.genre).toBe('Action RPG');
    expect(component.form.value.publisher).toBe('Bandai Namco Entertainment');
    expect(component.form.value.releaseYear).toBe(2022);
    expect(component.isLoading).toBeFalse();
  });

  it('should show error message when selected video game cannot be loaded', () => {
    videoGameServiceMock.getById.and.returnValue(
      throwError(() => new Error('API error'))
    );

    createComponent();

    expect(component.errorMessage).toBe('Unable to load this video game.');
    expect(component.isLoading).toBeFalse();
  });

  it('should not save when form is invalid', () => {
    videoGameServiceMock.getById.and.returnValue(of(mockGame));

    createComponent();

    component.form.patchValue({
      title: ''
    });

    component.save();

    expect(component.form.invalid).toBeTrue();
    expect(videoGameServiceMock.update).not.toHaveBeenCalled();
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('should save video game changes and navigate back to list', () => {
    videoGameServiceMock.getById.and.returnValue(of(mockGame));
    videoGameServiceMock.update.and.returnValue(of({
      ...mockGame,
      title: 'Updated Game'
    }));

    createComponent();

    component.form.patchValue({
      title: 'Updated Game'
    });

    component.save();

    expect(videoGameServiceMock.update).toHaveBeenCalledWith(1, {
      title: 'Updated Game',
      genre: 'Action RPG',
      publisher: 'Bandai Namco Entertainment',
      releaseYear: 2022,
      description: 'Test description'
    });

    expect(router.navigate).toHaveBeenCalledWith(['/']);
  });

  it('should show error message when save fails', () => {
    videoGameServiceMock.getById.and.returnValue(of(mockGame));
    videoGameServiceMock.update.and.returnValue(
      throwError(() => new Error('Save failed'))
    );

    createComponent();

    component.form.patchValue({
      title: 'Updated Game'
    });

    component.save();

    expect(component.errorMessage).toBe('Unable to save changes.');
    expect(component.isSaving).toBeFalse();
    expect(router.navigate).not.toHaveBeenCalled();
  });
});