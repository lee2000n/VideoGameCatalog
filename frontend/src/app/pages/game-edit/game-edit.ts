import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { VideoGameService } from '../../services/video-game.service';

@Component({
  selector: 'app-game-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './game-edit.html'
})
export class GameEditComponent implements OnInit {
  gameId = 0;
  isLoading = true;
  isSaving = false;
  errorMessage = '';

  form: FormGroup<{
    title: FormControl<string>;
    genre: FormControl<string>;
    publisher: FormControl<string>;
    releaseYear: FormControl<number>;
    description: FormControl<string>;
  }>;

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly videoGameService: VideoGameService
  ) {
    this.form = this.formBuilder.nonNullable.group({
      title: ['', [Validators.required, Validators.maxLength(120)]],
      genre: ['', [Validators.required, Validators.maxLength(80)]],
      publisher: ['', [Validators.required, Validators.maxLength(120)]],
      releaseYear: [2024, [Validators.required, Validators.min(1970), Validators.max(2100)]],
      description: ['', [Validators.maxLength(500)]]
    });
  }

  ngOnInit(): void {
    this.gameId = Number(this.route.snapshot.paramMap.get('id'));

    this.videoGameService.getById(this.gameId).subscribe({
      next: (game) => {
        this.form.patchValue({
          title: game.title,
          genre: game.genre,
          publisher: game.publisher,
          releaseYear: game.releaseYear,
          description: game.description ?? ''
        });

        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load this video game.';
        this.isLoading = false;
      }
    });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSaving = true;

    this.videoGameService.update(this.gameId, this.form.getRawValue()).subscribe({
      next: () => this.router.navigate(['/']),
      error: () => {
        this.errorMessage = 'Unable to save changes.';
        this.isSaving = false;
      }
    });
  }
}