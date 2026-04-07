"use client";

import { getThumbnailGradient } from "@/lib/mockData";

export default function VideoPlayer({ video }) {
  if (!video) return null;

  return (
    <div className="w-full">
      {/* Player area */}
      <div
        className="relative aspect-video w-full overflow-hidden rounded-xl bg-black"
        style={{ background: getThumbnailGradient(video.id) }}
      >
        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            className="flex h-16 w-16 items-center justify-center rounded-full bg-black/60 transition-transform hover:scale-110"
            id="play-button"
          >
            <svg viewBox="0 0 24 24" fill="white" className="ml-1 h-8 w-8">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div>

        {/* Fake progress bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
          <div className="h-full w-1/3 bg-[#cc0000]" />
        </div>

        {/* Duration badge */}
        <div className="absolute bottom-3 right-3 rounded bg-black/80 px-2 py-0.5 text-xs font-medium text-white">
          12:34
        </div>
      </div>
    </div>
  );
}
