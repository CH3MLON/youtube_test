"use client";

import { useState } from "react";
import Link from "next/link";
import { formatSubscribers, getInitials } from "@/lib/mockData";
import { Bell, BellOff } from "lucide-react";

export default function ChannelHeader({ channel, isOwner = false }) {
  const [subscribed, setSubscribed] = useState(false);

  if (!channel) return null;

  return (
    <div className="mb-6">
      {/* Banner */}
      <div
        className="h-28 w-full rounded-xl bg-gradient-to-r from-[#e5e5e5] to-[#d4d4d4] sm:h-40"
        style={
          channel.banner_url
            ? { backgroundImage: `url(${channel.banner_url})`, backgroundSize: "cover" }
            : undefined
        }
      />

      {/* Channel info */}
      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
        {/* Avatar */}
        <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-[#606060] text-xl font-semibold text-white sm:h-20 sm:w-20">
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

        {/* Details */}
        <div className="flex-1">
          <h1 className="text-xl font-bold text-[#0f0f0f] sm:text-2xl">
            {channel.name}
          </h1>
          <div className="mt-0.5 flex items-center gap-2 text-sm text-[#606060]">
            <span>@{channel.handle}</span>
            <span>·</span>
            <span>{formatSubscribers(channel.subscribers_count || 0)}</span>
          </div>
          {channel.description && (
            <p className="mt-1 line-clamp-2 text-sm text-[#606060]">
              {channel.description}
            </p>
          )}
        </div>

        {/* Subscribe button */}
        {!isOwner && (
          <button
            onClick={() => setSubscribed(!subscribed)}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              subscribed
                ? "bg-[#f2f2f2] text-[#0f0f0f] hover:bg-[#e5e5e5]"
                : "bg-[#0f0f0f] text-white hover:bg-[#272727]"
            }`}
            id="subscribe-btn"
          >
            {subscribed ? (
              <>
                <BellOff size={16} />
                Subscribed
              </>
            ) : (
              "Subscribe"
            )}
          </button>
        )}
      </div>
    </div>
  );
}
