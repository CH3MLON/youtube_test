"use client";

import VideoGrid from "@/components/VideoGrid";
import { mockVideos } from "@/lib/mockData";

const categories = [
  "All",
  "Tech",
  "Music",
  "Travel",
  "Cooking",
  "Gaming",
  "Education",
  "Sports",
  "News",
  "Entertainment",
];

import { useState } from "react";

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <div>
      {/* Category chips */}
      <div className="mb-6 flex gap-3 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`flex-shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
              activeCategory === cat
                ? "bg-[#0f0f0f] text-white"
                : "bg-[#f2f2f2] text-[#0f0f0f] hover:bg-[#e5e5e5]"
            }`}
            id={`category-${cat.toLowerCase()}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Video grid */}
      <VideoGrid videos={mockVideos} />
    </div>
  );
}
