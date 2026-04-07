"use client";

import { useState } from "react";
import Link from "next/link";
import { mockPlaylists, getThumbnailGradient, formatTimeAgo } from "@/lib/mockData";
import { Plus, ListVideo, Trash2 } from "lucide-react";

export default function PlaylistSection({ userId }) {
  const [playlists, setPlaylists] = useState(
    mockPlaylists.filter((p) => p.user_id === userId)
  );
  const [showCreate, setShowCreate] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const playlist = {
      id: Date.now(),
      user_id: userId,
      title: newTitle.trim(),
      description: newDesc.trim(),
      created_at: new Date().toISOString(),
      video_count: 0,
      videos: [],
    };
    setPlaylists([playlist, ...playlists]);
    setNewTitle("");
    setNewDesc("");
    setShowCreate(false);
  };

  const handleDelete = (id) => {
    setPlaylists(playlists.filter((p) => p.id !== id));
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-[#0f0f0f]">Playlists</h2>
        <button
          onClick={() => setShowCreate(!showCreate)}
          className="flex items-center gap-1 rounded-full bg-[#f2f2f2] px-3 py-1.5 text-sm font-medium text-[#0f0f0f] hover:bg-[#e5e5e5]"
          id="create-playlist-btn"
        >
          <Plus size={16} />
          New playlist
        </button>
      </div>

      {/* Create form */}
      {showCreate && (
        <form
          onSubmit={handleCreate}
          className="mb-4 rounded-xl border border-[#e5e5e5] bg-white p-4"
        >
          <input
            type="text"
            placeholder="Playlist title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="mb-2 w-full rounded-lg border border-[#e5e5e5] px-3 py-2 text-sm text-[#0f0f0f] outline-none focus:border-[#065fd4]"
            id="playlist-title-input"
          />
          <input
            type="text"
            placeholder="Description (optional)"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            className="mb-3 w-full rounded-lg border border-[#e5e5e5] px-3 py-2 text-sm text-[#0f0f0f] outline-none focus:border-[#065fd4]"
            id="playlist-desc-input"
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="rounded-full px-3 py-1.5 text-sm text-[#606060] hover:bg-[#f2f2f2]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-[#065fd4] px-4 py-1.5 text-sm font-medium text-white hover:bg-[#0556bf]"
              id="playlist-create-submit"
            >
              Create
            </button>
          </div>
        </form>
      )}

      {/* Playlist list */}
      {playlists.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10">
          <ListVideo size={48} className="mb-3 text-[#909090]" />
          <p className="text-sm text-[#606060]">No playlists yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {playlists.map((playlist) => (
            <div
              key={playlist.id}
              className="group relative overflow-hidden rounded-xl border border-[#e5e5e5] bg-white"
              id={`playlist-${playlist.id}`}
            >
              <Link href={`/playlist/${playlist.id}`}>
                {/* Thumbnail stack */}
                <div className="relative aspect-video w-full">
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        playlist.videos.length > 0
                          ? getThumbnailGradient(playlist.videos[0].id)
                          : "#e5e5e5",
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                    <ListVideo size={32} className="text-white" />
                    <span className="ml-2 text-lg font-bold text-white">
                      {playlist.video_count}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-3">
                  <h3 className="line-clamp-1 text-sm font-medium text-[#0f0f0f]">
                    {playlist.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#606060]">
                    {playlist.video_count} videos · Updated{" "}
                    {formatTimeAgo(playlist.created_at)}
                  </p>
                </div>
              </Link>

              {/* Delete button */}
              <button
                onClick={() => handleDelete(playlist.id)}
                className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white opacity-0 transition-opacity group-hover:opacity-100"
                title="Delete playlist"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
