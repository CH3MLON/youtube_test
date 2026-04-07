"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import VideoCard from "@/components/VideoCard";
import { mockVideos, formatTimeAgo } from "@/lib/mockData";
import { Clock, Trash2 } from "lucide-react";
import { useState } from "react";

// Simulate watch history — most recent first
const generateHistory = () => {
  return mockVideos
    .slice(0, 8)
    .map((video, i) => ({
      ...video,
      watched_at: new Date(
        Date.now() - i * 3600000 * (i + 1)
      ).toISOString(),
    }));
};

export default function HistoryPage() {
  const [history, setHistory] = useState(generateHistory());

  const handleClearAll = () => {
    if (confirm("Clear all watch history?")) {
      setHistory([]);
    }
  };

  const handleRemove = (videoId) => {
    setHistory(history.filter((h) => h.id !== videoId));
  };

  return (
    <ProtectedRoute>
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-xl font-bold text-[#0f0f0f]">Watch history</h1>
          {history.length > 0 && (
            <button
              onClick={handleClearAll}
              className="flex items-center gap-1 rounded-full px-3 py-1.5 text-sm text-[#606060] hover:bg-[#f2f2f2]"
              id="clear-history-btn"
            >
              <Trash2 size={14} />
              Clear all
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Clock size={48} className="mb-3 text-[#909090]" />
            <p className="text-base font-medium text-[#0f0f0f]">
              No watch history
            </p>
            <p className="mt-1 text-sm text-[#606060]">
              Videos you watch will appear here
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {history.map((video) => (
              <div
                key={video.id}
                className="group flex items-start gap-2"
                id={`history-item-${video.id}`}
              >
                <div className="flex-1">
                  <VideoCard video={video} horizontal />
                </div>
                <button
                  onClick={() => handleRemove(video.id)}
                  className="mt-2 flex h-8 w-8 items-center justify-center rounded-full opacity-0 hover:bg-[#f2f2f2] group-hover:opacity-100"
                  title="Remove"
                >
                  <Trash2 size={14} className="text-[#606060]" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}
