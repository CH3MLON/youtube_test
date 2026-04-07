"use client";

import { useParams } from "next/navigation";
import ChannelHeader from "@/components/ChannelHeader";
import VideoGrid from "@/components/VideoGrid";
import { mockChannels, mockVideos } from "@/lib/mockData";
import { useState } from "react";
import Link from "next/link";

const tabs = ["Videos", "Playlists", "About"];

export default function ChannelPage() {
  const params = useParams();
  const handle = params.handle;
  const channel = mockChannels.find((c) => c.handle === handle);
  const [activeTab, setActiveTab] = useState("Videos");

  if (!channel) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="text-center">
          <h2 className="text-lg font-bold text-[#0f0f0f]">
            Channel not found
          </h2>
          <p className="mt-1 text-sm text-[#606060]">
            This channel doesn&apos;t exist or has been removed.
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

  const channelVideos = mockVideos.filter(
    (v) => v.channel_id === channel.id
  );

  return (
    <div>
      <ChannelHeader channel={channel} />

      {/* Tabs */}
      <div className="mb-6 flex gap-0 border-b border-[#e5e5e5]">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`border-b-2 px-6 py-3 text-sm font-medium transition-colors ${
              activeTab === tab
                ? "border-[#0f0f0f] text-[#0f0f0f]"
                : "border-transparent text-[#606060] hover:text-[#0f0f0f]"
            }`}
            id={`tab-${tab.toLowerCase()}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === "Videos" && <VideoGrid videos={channelVideos} />}

      {activeTab === "Playlists" && (
        <div className="flex flex-col items-center justify-center py-16">
          <p className="text-sm text-[#606060]">
            This channel has no public playlists yet.
          </p>
        </div>
      )}

      {activeTab === "About" && (
        <div className="max-w-xl">
          <h3 className="mb-2 text-sm font-bold text-[#0f0f0f]">
            Description
          </h3>
          <p className="mb-6 text-sm text-[#606060]">
            {channel.description || "No description provided."}
          </p>
          <h3 className="mb-2 text-sm font-bold text-[#0f0f0f]">Details</h3>
          <div className="text-sm text-[#606060]">
            <p>
              Handle: @{channel.handle}
            </p>
            <p>
              Joined:{" "}
              {new Date(channel.created_at).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
