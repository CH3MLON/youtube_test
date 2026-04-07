"use client";

import Link from "next/link";
import { formatViews, formatTimeAgo, getThumbnailGradient, getInitials } from "@/lib/mockData";

export default function VideoCard({ video, horizontal = false }) {
  if (!video) return null;

  const channel = video.channel;

  if (horizontal) {
    return (
      <Link
        href={`/watch/${video.id}`}
        className="flex gap-2 rounded-lg p-1 hover:bg-[#f2f2f2]"
        id={`video-card-h-${video.id}`}
      >
        {/* Thumbnail */}
        <div
          className="relative h-24 w-40 flex-shrink-0 overflow-hidden rounded-lg"
          style={{ background: getThumbnailGradient(video.id) }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="rgba(255,255,255,0.85)" className="h-8 w-8">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          <div className="absolute bottom-1 right-1 rounded bg-black/80 px-1 py-0.5 text-[10px] font-medium text-white">
            12:34
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col justify-center overflow-hidden py-0.5">
          <h3 className="line-clamp-2 text-sm font-medium leading-tight text-[#0f0f0f]">
            {video.title}
          </h3>
          {channel && (
            <p className="mt-1 text-xs text-[#606060]">{channel.name}</p>
          )}
          <p className="text-xs text-[#606060]">
            {formatViews(video.views_count)} views · {formatTimeAgo(video.created_at)}
          </p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/watch/${video.id}`}
      className="group flex flex-col"
      id={`video-card-${video.id}`}
    >
      {/* Thumbnail */}
      <div
        className="relative aspect-video w-full overflow-hidden rounded-xl"
        style={{ background: getThumbnailGradient(video.id) }}
      >
        <div className="absolute inset-0 flex items-center justify-center opacity-80 transition-opacity group-hover:opacity-100">
          <svg viewBox="0 0 24 24" fill="rgba(255,255,255,0.9)" className="h-12 w-12 drop-shadow">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
        <div className="absolute bottom-2 right-2 rounded bg-black/80 px-1.5 py-0.5 text-xs font-medium text-white">
          12:34
        </div>
      </div>

      {/* Info */}
      <div className="mt-3 flex gap-3">
        {/* Channel avatar */}
        {channel && (
          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#606060] text-xs font-medium text-white">
            {channel.avatar_url ? (
              <img
                src={channel.avatar_url}
                alt={channel.name}
                className="h-full w-full rounded-full object-cover"
              />
            ) : (
              getInitials(channel.name)
            )}
          </div>
        )}
        <div className="flex-1 overflow-hidden">
          <h3 className="line-clamp-2 text-sm font-medium leading-tight text-[#0f0f0f]">
            {video.title}
          </h3>
          {channel && (
            <p className="mt-1 text-xs text-[#606060] hover:text-[#0f0f0f]">
              {channel.name}
            </p>
          )}
          <p className="text-xs text-[#606060]">
            {formatViews(video.views_count)} views · {formatTimeAgo(video.created_at)}
          </p>
        </div>
      </div>
    </Link>
  );
}
