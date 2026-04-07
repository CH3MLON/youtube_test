"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import VideoCard from "@/components/VideoCard";
import { mockPlaylists, formatTimeAgo } from "@/lib/mockData";
import { ListVideo, Play } from "lucide-react";

export default function PlaylistPage() {
  const params = useParams();
  const playlistId = parseInt(params.id);
  const playlist = mockPlaylists.find((p) => p.id === playlistId);

  if (!playlist) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="text-center">
          <h2 className="text-lg font-bold text-[#0f0f0f]">
            Playlist not found
          </h2>
          <Link
            href="/"
            className="mt-4 inline-block rounded-full bg-[#065fd4] px-4 py-2 text-sm text-white"
          >
            Go home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 lg:flex-row">
      {/* Playlist info sidebar */}
      <div className="w-full rounded-xl bg-gradient-to-b from-[#2563eb] to-[#1e40af] p-6 text-white lg:w-80 lg:flex-shrink-0">
        <h1 className="text-xl font-bold">{playlist.title}</h1>
        {playlist.description && (
          <p className="mt-2 text-sm text-white/80">{playlist.description}</p>
        )}
        <div className="mt-4 flex items-center gap-2 text-sm text-white/70">
          <ListVideo size={16} />
          <span>{playlist.video_count} videos</span>
        </div>
        <p className="mt-1 text-xs text-white/60">
          Updated {formatTimeAgo(playlist.created_at)}
        </p>

        {playlist.videos.length > 0 && (
          <Link
            href={`/watch/${playlist.videos[0].id}`}
            className="mt-6 flex items-center justify-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-medium text-[#0f0f0f] hover:bg-white/90"
            id="play-all-btn"
          >
            <Play size={16} fill="#0f0f0f" />
            Play all
          </Link>
        )}
      </div>

      {/* Video list */}
      <div className="flex-1">
        {playlist.videos.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <ListVideo size={48} className="mb-3 text-[#909090]" />
            <p className="text-sm text-[#606060]">
              No videos in this playlist
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {playlist.videos.map((video, index) => (
              <div key={video.id} className="flex items-center gap-3">
                <span className="w-6 text-center text-sm text-[#606060]">
                  {index + 1}
                </span>
                <div className="flex-1">
                  <VideoCard video={video} horizontal />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
