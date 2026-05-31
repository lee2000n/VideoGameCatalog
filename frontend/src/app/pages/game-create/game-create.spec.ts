import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { of, throwError } from 'rxjs';

import { GameCreateComponent } from './game-create';
import { VideoGameService } from '../../services/video-game.service';

describe('GameCreateComponent', () => {
  let component: GameCreateComponent;
  let fixture: ComponentFixture<GameCreateComponent>;
  let router: Router;

  const videoGameServiceMock = {
    create: jasmine.createSpy('create')
  };

  beforeEach(async () => {
    videoGameServiceMock.create.calls.reset();

    await TestBed.configureTestingModule({
      imports: [GameCreateComponent],
      providers: [
        { provide: VideoGameService, useValue: videoGameServiceMock },
        provideRouter([])
      ]
    }).compileComponents();

    router = TestBed.inject(Router);
    spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));

    fixture = TestBed.createComponent(GameCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should not save when form is invalid', () => {
    component.form.patchValue({
      title: ''
    });

    component.save();

    expect(component.form.invalid).toBeTrue();
    expect(videoGameServiceMock.create).not.toHaveBeenCalled();
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('should create video game and navigate back to list', () => {
    videoGameServiceMock.create.and.returnValue(of({
      id: 1,
      title: 'New Game',
      genre: 'RPG',
      publisher: 'Test Publisher',
      releaseYear: 2024,
      description: 'Test description'
    }));

    component.form.patchValue({
      title: 'New Game',
      genre: 'RPG',
      publisher: 'Test Publisher',
      releaseYear: 2024,
      description: 'Test description'
    });

    component.save();

    expect(videoGameServiceMock.create).toHaveBeenCalledWith({
      title: 'New Game',
      genre: 'RPG',
      publisher: 'Test Publisher',
      releaseYear: 2024,
      description: 'Test description'
    });

    expect(router.navigate).toHaveBeenCalledWith(['/']);
  });

  it('should show error message when create fails', () => {
    videoGameServiceMock.create.and.returnValue(
      throwError(() => new Error('Create failed'))
    );

    component.form.patchValue({
      title: 'New Game',
      genre: 'RPG',
      publisher: 'Test Publisher',
      releaseYear: 2024,
      description: 'Test description'
    });

    component.save();

    expect(component.errorMessage).toBe('Unable to create video game.');
    expect(component.isSaving).toBeFalse();
    expect(router.navigate).not.toHaveBeenCalled();
  });
});