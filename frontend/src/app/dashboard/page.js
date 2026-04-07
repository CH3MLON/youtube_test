"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import DashboardTable from "@/components/DashboardTable";
import { mockVideos, formatViews } from "@/lib/mockData";
import { Upload, Eye, ThumbsUp, MessageSquare } from "lucide-react";
import Link from "next/link";

// Simulate "my videos" as the first channel's videos
const myVideos = mockVideos.filter((v) => v.channel_id === 1);

export default function DashboardPage() {
  // Aggregate stats
  const totalViews = myVideos.reduce((sum, v) => sum + v.views_count, 0);
  const totalLikes = myVideos.reduce((sum, v) => sum + v.likes_count, 0);
  const totalVideos = myVideos.length;

  return (
    <ProtectedRoute>
      <div>
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-xl font-bold text-[#0f0f0f]">
            Creator Dashboard
          </h1>
          <Link
            href="/upload"
            className="flex items-center gap-2 rounded-full bg-[#065fd4] px-4 py-2 text-sm font-medium text-white hover:bg-[#0556bf]"
            id="dashboard-upload-btn"
          >
            <Upload size={16} />
            Upload video
          </Link>
        </div>

        {/* Stats cards */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-[#e5e5e5] bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
                <svg
                  viewBox="0 0 24 24"
                  fill="#065fd4"
                  className="h-5 w-5"
                >
                  <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8 12.5v-9l6 4.5-6 4.5z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#0f0f0f]">
                  {totalVideos}
                </p>
                <p className="text-xs text-[#606060]">Total Videos</p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#e5e5e5] bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50">
                <Eye size={20} className="text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#0f0f0f]">
                  {formatViews(totalViews)}
                </p>
                <p className="text-xs text-[#606060]">Total Views</p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#e5e5e5] bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-50">
                <ThumbsUp size={20} className="text-red-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#0f0f0f]">
                  {formatViews(totalLikes)}
                </p>
                <p className="text-xs text-[#606060]">Total Likes</p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#e5e5e5] bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-50">
                <MessageSquare size={20} className="text-purple-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#0f0f0f]">
                  {Math.floor(Math.random() * 200 + 50)}
                </p>
                <p className="text-xs text-[#606060]">Total Comments</p>
              </div>
            </div>
          </div>
        </div>

        {/* Videos table */}
        <h2 className="mb-4 text-base font-bold text-[#0f0f0f]">
          Your videos
        </h2>
        <DashboardTable videos={myVideos} />
      </div>
    </ProtectedRoute>
  );
}
