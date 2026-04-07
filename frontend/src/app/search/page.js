"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import VideoGrid from "@/components/VideoGrid";
import { mockVideos, mockChannels, getInitials, formatSubscribers } from "@/lib/mockData";
import Link from "next/link";

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";

  const queryLower = query.toLowerCase();

  // Filter videos by title
  const matchedVideos = mockVideos.filter(
    (v) =>
      v.title.toLowerCase().includes(queryLower) ||
      v.description.toLowerCase().includes(queryLower)
  );

  // Filter channels by name or handle
  const matchedChannels = mockChannels.filter(
    (c) =>
      c.name.toLowerCase().includes(queryLower) ||
      c.handle.toLowerCase().includes(queryLower)
  );

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="mb-6 text-lg font-bold text-[#0f0f0f]">
        Search results for &ldquo;{query}&rdquo;
      </h1>

      {/* Matched channels */}
      {matchedChannels.length > 0 && (
        <div className="mb-8">
          {matchedChannels.map((channel) => (
            <Link
              key={channel.id}
              href={`/channel/${channel.handle}`}
              className="flex items-center gap-4 rounded-xl p-4 hover:bg-[#f2f2f2]"
              id={`search-channel-${channel.id}`}
            >
              <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-[#606060] text-lg font-medium text-white">
                {getInitials(channel.name)}
              </div>
              <div>
                <h3 className="text-sm font-medium text-[#0f0f0f]">
                  {channel.name}
                </h3>
                <p className="text-xs text-[#606060]">
                  @{channel.handle} · {formatSubscribers(channel.subscribers_count)}
                </p>
                <p className="mt-0.5 line-clamp-1 text-xs text-[#606060]">
                  {channel.description}
                </p>
              </div>
            </Link>
          ))}
          <div className="my-4 border-b border-[#e5e5e5]" />
        </div>
      )}

      {/* Matched videos */}
      {matchedVideos.length > 0 ? (
        <VideoGrid videos={matchedVideos} />
      ) : (
        <div className="flex flex-col items-center justify-center py-16">
          <svg viewBox="0 0 24 24" fill="#909090" className="mb-4 h-16 w-16">
            <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
          </svg>
          <p className="text-base font-medium text-[#0f0f0f]">
            No results found
          </p>
          <p className="mt-1 text-sm text-[#606060]">
            Try different keywords or check your spelling
          </p>
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#e5e5e5] border-t-[#065fd4]" />
        </div>
      }
    >
      <SearchResults />
    </Suspense>
  );
}
