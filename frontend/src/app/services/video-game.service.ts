import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { UpdateVideoGame, VideoGame } from '../models/video-game';

@Injectable({ providedIn: 'root' })
export class VideoGameService {
  private readonly baseUrl = `${environment.apiBaseUrl}/videogames`;

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<VideoGame[]> {
    return this.http.get<VideoGame[]>(this.baseUrl);
  }

  getById(id: number): Observable<VideoGame> {
    return this.http.get<VideoGame>(`${this.baseUrl}/${id}`);
  }

  update(id: number, game: UpdateVideoGame): Observable<VideoGame> {
    return this.http.put<VideoGame>(`${this.baseUrl}/${id}`, game);
  }
}
