"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import VideoPlayer from "@/components/VideoPlayer";
import CommentSection from "@/components/CommentSection";
import VideoCard from "@/components/VideoCard";
import { useAuth } from "@/lib/auth";
import {
  mockVideos,
  formatViews,
  formatTimeAgo,
  getInitials,
} from "@/lib/mockData";
import { ThumbsUp, ThumbsDown, Share2, ListPlus, Flag } from "lucide-react";

export default function WatchPage() {
  const params = useParams();
  const videoId = parseInt(params.id);
  const video = mockVideos.find((v) => v.id === videoId);
  const { user } = useAuth();

  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [showFullDesc, setShowFullDesc] = useState(false);

  // Suggested videos (exclude current)
  const suggested = mockVideos.filter((v) => v.id !== videoId).slice(0, 8);

  if (!video) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="text-center">
          <h2 className="text-lg font-bold text-[#0f0f0f]">
            Video not found
          </h2>
          <p className="mt-1 text-sm text-[#606060]">
            This video may have been removed or is unavailable.
          </p>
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

  const channel = video.channel;

  const handleLike = () => {
    setLiked(!liked);
    if (disliked) setDisliked(false);
  };

  const handleDislike = () => {
    setDisliked(!disliked);
    if (liked) setLiked(false);
  };

  return (
    <div className="flex flex-col gap-6 lg:flex-row">
      {/* Main content */}
      <div className="flex-1 lg:max-w-[calc(100%-380px)]">
        {/* Video player */}
        <VideoPlayer video={video} />

        {/* Video title */}
        <h1 className="mt-3 text-lg font-bold leading-snug text-[#0f0f0f]">
          {video.title}
        </h1>

        {/* Channel info + actions */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
          {/* Channel */}
          <div className="flex items-center gap-3">
            <Link
              href={`/channel/${channel?.handle || "unknown"}`}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#606060] text-sm font-medium text-white"
            >
              {channel?.avatar_url ? (
                <img
                  src={channel.avatar_url}
                  alt={channel.name}
                  className="h-full w-full rounded-full object-cover"
                />
              ) : (
                getInitials(channel?.name || "U")
              )}
            </Link>
            <div>
              <Link
                href={`/channel/${channel?.handle || "unknown"}`}
                className="text-sm font-medium text-[#0f0f0f] hover:text-[#0f0f0f]"
              >
                {channel?.name}
              </Link>
              <p className="text-xs text-[#606060]">15.4K subscribers</p>
            </div>
            <button
              className="ml-2 rounded-full bg-[#0f0f0f] px-4 py-2 text-sm font-medium text-white hover:bg-[#272727]"
              id="watch-subscribe-btn"
            >
              Subscribe
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <div className="flex overflow-hidden rounded-full bg-[#f2f2f2]">
              <button
                onClick={handleLike}
                className={`flex items-center gap-1 border-r border-[#ccc] px-4 py-2 text-sm font-medium hover:bg-[#e5e5e5] ${
                  liked ? "text-[#065fd4]" : "text-[#0f0f0f]"
                }`}
                id="like-btn"
              >
                <ThumbsUp size={18} fill={liked ? "#065fd4" : "none"} />
                {formatViews(video.likes_count + (liked ? 1 : 0))}
              </button>
              <button
                onClick={handleDislike}
                className={`flex items-center px-4 py-2 hover:bg-[#e5e5e5] ${
                  disliked ? "text-[#065fd4]" : "text-[#0f0f0f]"
                }`}
                id="dislike-btn"
              >
                <ThumbsDown
                  size={18}
                  fill={disliked ? "#065fd4" : "none"}
                />
              </button>
            </div>

            <button className="flex items-center gap-1 rounded-full bg-[#f2f2f2] px-4 py-2 text-sm font-medium text-[#0f0f0f] hover:bg-[#e5e5e5]">
              <Share2 size={18} />
              Share
            </button>

            <button className="flex items-center gap-1 rounded-full bg-[#f2f2f2] px-4 py-2 text-sm font-medium text-[#0f0f0f] hover:bg-[#e5e5e5]">
              <ListPlus size={18} />
              Save
            </button>
          </div>
        </div>

        {/* Description */}
        <div className="mt-4 rounded-xl bg-[#f2f2f2] p-3">
          <div className="flex gap-2 text-sm font-medium text-[#0f0f0f]">
            <span>{formatViews(video.views_count)} views</span>
            <span>{formatTimeAgo(video.created_at)}</span>
          </div>
          <div className={`mt-1 text-sm text-[#0f0f0f] ${showFullDesc ? "" : "line-clamp-2"}`}>
            {video.description}
          </div>
          {video.description && video.description.length > 100 && (
            <button
              onClick={() => setShowFullDesc(!showFullDesc)}
              className="mt-1 text-sm font-medium text-[#0f0f0f]"
            >
              {showFullDesc ? "Show less" : "...more"}
            </button>
          )}
        </div>

        {/* Comments */}
        <CommentSection videoId={videoId} />
      </div>

      {/* Suggested videos sidebar */}
      <div className="w-full lg:w-[360px]">
        <h3 className="mb-3 text-sm font-bold text-[#0f0f0f]">
          Suggested videos
        </h3>
        <div className="flex flex-col gap-2">
          {suggested.map((v) => (
            <VideoCard key={v.id} video={v} horizontal />
          ))}
        </div>
      </div>
    </div>
  );
}
