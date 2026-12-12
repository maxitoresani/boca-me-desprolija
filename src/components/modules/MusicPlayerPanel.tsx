"use client";

import React, { useEffect, useRef, useState } from "react";
import { ExternalLink, Music, Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { SONGS_LIST, SPOTIFY_PLAYLISTS } from "@/data/cultureData";
import { useAppPreferences } from "../ThemeProvider";

function getSpotifyEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (!parsed.hostname.includes("spotify.com")) return null;
    const cleanPath = parsed.pathname.replace(/^\/intl-[a-z]+\//, "/");
    return `https://open.spotify.com/embed${cleanPath}?utm_source=generator&theme=0`;
  } catch {
    return null;
  }
}

export function MusicPlayerPanel() {
  const { spotifyPlaylistUrl } = useAppPreferences();
  const [selectedPlaylistIdx, setSelectedPlaylistIdx] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showLyrics, setShowLyrics] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const activeSpotifyUrl =
    spotifyPlaylistUrl.trim() || SPOTIFY_PLAYLISTS[selectedPlaylistIdx]?.url || "";
  const spotifyEmbed = activeSpotifyUrl ? getSpotifyEmbedUrl(activeSpotifyUrl) : null;

  const currentSong = SONGS_LIST[currentIndex] ?? SONGS_LIST[0];
  const hasLocalAudio = Boolean(currentSong.audioUrl);

  useEffect(() => {
    const el = audioRef.current;
    if (!el || !hasLocalAudio) return;
    if (isPlaying) {
      el.play().catch(() => {
        // autoplay blocked
      });
    } else {
      el.pause();
    }
  }, [isPlaying, currentIndex, hasLocalAudio]);

  const handlePrev = () => {
    setCurrentIndex((i) => (i - 1 + SONGS_LIST.length) % SONGS_LIST.length);
    setIsPlaying(true);
  };

  const handleNext = () => {
    setCurrentIndex((i) => (i + 1) % SONGS_LIST.length);
    setIsPlaying(true);
  };

  const handleSelectTrack = (idx: number) => {
    setCurrentIndex(idx);
    setIsPlaying(true);
  };

  const isValidVideoId = /^[a-zA-Z0-9_-]{11}$/.test(currentSong.youtubeId);
  const embedSrc = `https://www.youtube.com/embed/${
    isValidVideoId ? currentSong.youtubeId : "ZSmnIHhGdVs"
  }?autoplay=1&rel=0`;

  return (
    <div className="space-y-4">
      {/* Selector de 3 Playlists reales de Spotify */}
      <div className="space-y-2">
        <div className="flex flex-wrap gap-1.5">
          {SPOTIFY_PLAYLISTS.map((pl, idx) => (
            <button
              key={pl.id}
              type="button"
              onClick={() => setSelectedPlaylistIdx(idx)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                !spotifyPlaylistUrl.trim() && selectedPlaylistIdx === idx
                  ? "boca-gold-gradient text-[#041024]"
                  : "border border-white/15 bg-black/25 text-slate-200 hover:border-yellow-400"
              }`}
            >
              {pl.label}
            </button>
          ))}
        </div>

        {spotifyEmbed && (
          <div className="overflow-hidden rounded-2xl border border-yellow-400/35 bg-black shadow-lg">
            <iframe
              key={spotifyEmbed}
              src={spotifyEmbed}
              width="100%"
              height="352"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              title="Spotify Boca me desprolija"
            />
          </div>
        )}
      </div>

      {/* Reproductor local / letras */}
      <div className="rounded-2xl border border-yellow-400/35 bg-[#041024]/90 p-4 text-white space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl boca-gold-gradient text-[#041024] shadow">
              <Music className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-yellow-300">
                Letras & Pistas • {currentSong.type}
              </span>
              <h4 className="text-sm font-black leading-tight truncate">{currentSong.title}</h4>
              <p className="text-[11px] text-slate-300 truncate">{currentSong.artist}</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              className="rounded-full border border-white/20 bg-white/10 p-2 text-white hover:bg-white/20 cursor-pointer"
              aria-label="Tema anterior"
            >
              <SkipBack className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="boca-gold-gradient rounded-full p-2.5 text-[#041024] shadow-lg hover:scale-105 cursor-pointer"
              aria-label={isPlaying ? "Pausar" : "Reproducir"}
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="rounded-full border border-white/20 bg-white/10 p-2 text-white hover:bg-white/20 cursor-pointer"
              aria-label="Tema siguiente"
            >
              <SkipForward className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {hasLocalAudio ? (
          <audio
            ref={audioRef}
            key={currentSong.id}
            src={currentSong.audioUrl}
            controls
            onEnded={handleNext}
            className="w-full h-9"
          />
        ) : (
          isPlaying && (
            <div className="h-px w-px overflow-hidden opacity-0 pointer-events-none" aria-hidden="true">
              <iframe
                key={`${currentSong.id}-${isPlaying}`}
                src={embedSrc}
                title={currentSong.title}
                width="1"
                height="1"
                allow="autoplay; encrypted-media"
              />
            </div>
          )
        )}

        <div className="flex items-center justify-between text-[11px] text-slate-300">
          <button
            type="button"
            onClick={() => setShowLyrics((s) => !s)}
            className="text-yellow-300 font-semibold hover:underline cursor-pointer"
          >
            {showLyrics ? "Ocultar letra" : "Ver letra"}
          </button>
          <a
            href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
              `${currentSong.title} ${currentSong.artist} boca juniors`
            )}`}
            className="inline-flex items-center gap-1 text-slate-300 hover:text-yellow-300"
          >
            Ver video en YouTube <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        {showLyrics && (
          <div className="rounded-xl bg-black/35 p-3 text-xs text-slate-200 italic border-l-2 border-yellow-400">
            “{currentSong.lyricsPreview}”
          </div>
        )}
      </div>

      <div className="space-y-1.5">
        <div className="text-[11px] font-bold uppercase tracking-wider text-yellow-300">
          Letras de Canciones ({SONGS_LIST.length})
        </div>
        <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
          {SONGS_LIST.map((song, idx) => {
            const active = idx === currentIndex;
            return (
              <button
                key={song.id}
                type="button"
                onClick={() => handleSelectTrack(idx)}
                className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition cursor-pointer ${
                  active
                    ? "border-yellow-400 bg-yellow-400/15"
                    : "border-white/10 bg-black/25 hover:border-yellow-400/40"
                }`}
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate">
                    {idx + 1}. {song.title}
                  </div>
                  <div className="text-[10px] text-slate-300 truncate">{song.artist}</div>
                </div>
                <span className="shrink-0 text-yellow-300">
                  {active && isPlaying ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="h-3.5 w-3.5" />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
