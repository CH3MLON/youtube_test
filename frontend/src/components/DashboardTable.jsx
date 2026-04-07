"use client";

import { useState } from "react";
import Link from "next/link";
import { formatViews, formatTimeAgo, getThumbnailGradient } from "@/lib/mockData";
import { Edit2, Trash2, Eye, EyeOff, MoreVertical, ThumbsUp, MessageSquare } from "lucide-react";

export default function DashboardTable({ videos: initialVideos }) {
  const [videos, setVideos] = useState(initialVideos || []);
  const [menuOpen, setMenuOpen] = useState(null);

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this video?")) {
      setVideos(videos.filter((v) => v.id !== id));
    }
    setMenuOpen(null);
  };

  if (videos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-[#e5e5e5] bg-white py-16">
        <svg viewBox="0 0 24 24" fill="#909090" className="mb-4 h-16 w-16">
          <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8 12.5v-9l6 4.5-6 4.5z" />
        </svg>
        <p className="text-base font-medium text-[#0f0f0f]">No videos yet</p>
        <p className="mt-1 text-sm text-[#606060]">
          Upload your first video to get started
        </p>
        <Link
          href="/upload"
          className="mt-4 rounded-full bg-[#065fd4] px-4 py-2 text-sm font-medium text-white hover:bg-[#0556bf]"
        >
          Upload video
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[#e5e5e5] bg-white">
      {/* Header */}
      <div className="grid grid-cols-[1fr_100px_100px_100px_80px_40px] gap-4 border-b border-[#e5e5e5] bg-[#fafafa] px-4 py-3 text-xs font-medium text-[#606060]">
        <span>Video</span>
        <span className="text-center">Visibility</span>
        <span className="text-center">Views</span>
        <span className="text-center">Likes</span>
        <span className="text-center">Comments</span>
        <span></span>
      </div>

      {/* Rows */}
      {videos.map((video) => (
        <div
          key={video.id}
          className="grid grid-cols-[1fr_100px_100px_100px_80px_40px] items-center gap-4 border-b border-[#e5e5e5] px-4 py-3 last:border-b-0 hover:bg-[#fafafa]"
          id={`dashboard-video-${video.id}`}
        >
          {/* Video info */}
          <div className="flex items-center gap-3">
            <div
              className="h-12 w-20 flex-shrink-0 rounded-md"
              style={{ background: getThumbnailGradient(video.id) }}
            />
            <div className="min-w-0">
              <Link
                href={`/watch/${video.id}`}
                className="line-clamp-1 text-sm font-medium text-[#0f0f0f] hover:text-[#065fd4]"
              >
                {video.title}
              </Link>
              <p className="text-xs text-[#606060]">
                {formatTimeAgo(video.created_at)}
              </p>
            </div>
          </div>

          {/* Visibility */}
          <div className="flex items-center justify-center">
            {video.visibility === "public" ? (
              <span className="flex items-center gap-1 text-xs text-[#065fd4]">
                <Eye size={12} /> Public
              </span>
            ) : video.visibility === "private" ? (
              <span className="flex items-center gap-1 text-xs text-[#606060]">
                <EyeOff size={12} /> Private
              </span>
            ) : (
              <span className="flex items-center gap-1 text-xs text-[#909090]">
                <EyeOff size={12} /> Unlisted
              </span>
            )}
          </div>

          {/* Views */}
          <div className="text-center text-sm text-[#0f0f0f]">
            {formatViews(video.views_count)}
          </div>

          {/* Likes */}
          <div className="flex items-center justify-center gap-1 text-sm text-[#0f0f0f]">
            <ThumbsUp size={12} />
            {formatViews(video.likes_count)}
          </div>

          {/* Comments */}
          <div className="flex items-center justify-center gap-1 text-sm text-[#0f0f0f]">
            <MessageSquare size={12} />
            {Math.floor(Math.random() * 50)}
          </div>

          {/* Actions menu */}
          <div className="relative">
            <button
              onClick={() =>
                setMenuOpen(menuOpen === video.id ? null : video.id)
              }
              className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#f2f2f2]"
            >
              <MoreVertical size={16} className="text-[#606060]" />
            </button>
            {menuOpen === video.id && (
              <div className="absolute right-0 top-8 z-10 w-36 rounded-lg border border-[#e5e5e5] bg-white py-1 shadow-md">
                <Link
                  href={`/watch/${video.id}`}
                  className="flex items-center gap-2 px-3 py-2 text-sm text-[#0f0f0f] hover:bg-[#f2f2f2]"
                  onClick={() => setMenuOpen(null)}
                >
                  <Eye size={14} />
                  View
                </Link>
                <button
                  className="flex w-full items-center gap-2 px-3 py-2 text-sm text-[#0f0f0f] hover:bg-[#f2f2f2]"
                  onClick={() => setMenuOpen(null)}
                >
                  <Edit2 size={14} />
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(video.id)}
                  className="flex w-full items-center gap-2 px-3 py-2 text-sm text-[#cc0000] hover:bg-[#f2f2f2]"
                >
                  <Trash2 size={14} />
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
