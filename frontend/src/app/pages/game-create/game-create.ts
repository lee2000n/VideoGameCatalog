import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { VideoGameService } from '../../services/video-game.service';

@Component({
  selector: 'app-game-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './game-create.html'
})
export class GameCreateComponent {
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

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSaving = true;

    this.videoGameService.create(this.form.getRawValue()).subscribe({
      next: () => this.router.navigate(['/']),
      error: () => {
        this.errorMessage = 'Unable to create video game.';
        this.isSaving = false;
      }
    });
  }
}