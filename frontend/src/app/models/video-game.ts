export interface VideoGame {
  id: number;
  title: string;
  genre: string;
  publisher: string;
  releaseYear: number;
  description?: string | null;
}

export type CreateVideoGame = Omit<VideoGame, 'id'>;
export type UpdateVideoGame = Omit<VideoGame, 'id'>;