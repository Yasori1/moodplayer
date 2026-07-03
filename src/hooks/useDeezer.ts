import { useState } from "react";
import type { MusicTrack } from "../types/deezer";

interface FetchState {
  tracks: MusicTrack[];
  loading: boolean;
  error: string | null;
}

export function useMusic() {
  const [state, setState] = useState<FetchState>({
    tracks: [],
    loading: false,
    error: null,
  });

  const searchTracks = async (query: string) => {
    setState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      const res = await fetch(
        `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&limit=24`
      );

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = await res.json();
      const tracks: MusicTrack[] = (data.results ?? [])
        .filter((item: any) => item.previewUrl)
        .map((item: any) => ({
          id: item.trackId,
          title: item.trackName,
          artist: item.artistName,
          album: item.collectionName ?? "",
          genre: item.primaryGenreName ?? "",
          previewUrl: item.previewUrl,
          coverUrl: item.artworkUrl100
            ? item.artworkUrl100.replace(/100x100bb\.jpg$/, "400x400bb.jpg")
            : "",
          link: item.trackViewUrl ?? item.collectionViewUrl ?? "",
          duration: item.trackTimeMillis ?? 0,
        }));

      setState({
        tracks,
        loading: false,
        error: tracks.length === 0 ? "Şarkı bulunamadı." : null,
      });
    } catch (error) {
      setState({
        tracks: [],
        loading: false,
        error: "Şarkılar yüklenemedi, tekrar dene!",
      });
    }
  };

  return { ...state, searchTracks };
}