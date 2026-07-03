export interface MusicTrack {
  id: number;
  title: string;
  artist: string;
  album: string;
  genre: string;
  previewUrl: string;
  coverUrl: string;
  link: string;
  duration: number;
}

export interface DeezerTrack {
  id: number;
  title: string;
  duration: number;
  preview: string;
  link: string;
  rank: number;
  artist: {
    id: number;
    name: string;
    picture_medium: string;
    link: string;
  };
  album: {
    id: number;
    title: string;
    cover_medium: string;
    cover_xl: string;
    link: string;
  };
}

export interface DeezerResponse {
  data: DeezerTrack[];
  total: number;
}