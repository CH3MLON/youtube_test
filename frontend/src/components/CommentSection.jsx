"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { formatTimeAgo, getInitials, mockComments } from "@/lib/mockData";
import { MoreVertical, Edit2, Trash2 } from "lucide-react";

export default function CommentSection({ videoId }) {
  const { user } = useAuth();
  const [comments, setComments] = useState(
    mockComments.filter((c) => c.video_id === videoId)
  );
  const [newComment, setNewComment] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editContent, setEditContent] = useState("");
  const [menuOpen, setMenuOpen] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newComment.trim() || !user) return;

    const comment = {
      id: Date.now(),
      video_id: videoId,
      user_id: user.id,
      content: newComment.trim(),
      created_at: new Date().toISOString(),
      user: { id: user.id, username: user.username, avatar_url: null },
    };
    setComments([comment, ...comments]);
    setNewComment("");
  };

  const handleEdit = (id) => {
    const comment = comments.find((c) => c.id === id);
    if (comment) {
      setEditingId(id);
      setEditContent(comment.content);
      setMenuOpen(null);
    }
  };

  const handleSaveEdit = (id) => {
    setComments(
      comments.map((c) =>
        c.id === id ? { ...c, content: editContent.trim() } : c
      )
    );
    setEditingId(null);
    setEditContent("");
  };

  const handleDelete = (id) => {
    setComments(comments.filter((c) => c.id !== id));
    setMenuOpen(null);
  };

  return (
    <div className="mt-6">
      <h3 className="mb-4 text-base font-bold text-[#0f0f0f]">
        {comments.length} Comments
      </h3>

      {/* Add comment */}
      {user ? (
        <form onSubmit={handleSubmit} className="mb-6 flex gap-3">
          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#065fd4] text-xs font-medium text-white">
            {user.username?.[0]?.toUpperCase() || "U"}
          </div>
          <div className="flex flex-1 flex-col">
            <input
              type="text"
              placeholder="Add a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="border-b border-[#e5e5e5] bg-transparent pb-1 text-sm text-[#0f0f0f] outline-none placeholder:text-[#909090] focus:border-[#0f0f0f]"
              id="comment-input"
            />
            {newComment.trim() && (
              <div className="mt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setNewComment("")}
                  className="rounded-full px-3 py-1.5 text-sm font-medium text-[#0f0f0f] hover:bg-[#f2f2f2]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-[#065fd4] px-3 py-1.5 text-sm font-medium text-white hover:bg-[#0556bf]"
                  id="comment-submit"
                >
                  Comment
                </button>
              </div>
            )}
          </div>
        </form>
      ) : (
        <p className="mb-6 text-sm text-[#606060]">
          Please{" "}
          <a href="/login" className="text-[#065fd4] hover:underline">
            sign in
          </a>{" "}
          to comment.
        </p>
      )}

      {/* Comment list */}
      <div className="flex flex-col gap-4">
        {comments.map((comment) => (
          <div key={comment.id} className="flex gap-3" id={`comment-${comment.id}`}>
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#606060] text-xs font-medium text-white">
              {getInitials(comment.user.username)}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-[#0f0f0f]">
                  @{comment.user.username}
                </span>
                <span className="text-xs text-[#606060]">
                  {formatTimeAgo(comment.created_at)}
                </span>
              </div>

              {editingId === comment.id ? (
                <div className="mt-1">
                  <input
                    type="text"
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className="w-full border-b border-[#0f0f0f] bg-transparent pb-1 text-sm text-[#0f0f0f] outline-none"
                  />
                  <div className="mt-2 flex gap-2">
                    <button
                      onClick={() => setEditingId(null)}
                      className="rounded-full px-3 py-1.5 text-sm text-[#0f0f0f] hover:bg-[#f2f2f2]"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleSaveEdit(comment.id)}
                      className="rounded-full bg-[#065fd4] px-3 py-1.5 text-sm text-white"
                    >
                      Save
                    </button>
                  </div>
                </div>
              ) : (
                <p className="mt-0.5 text-sm text-[#0f0f0f]">
                  {comment.content}
                </p>
              )}
            </div>

            {/* Menu for own comments */}
            {user && user.id === comment.user_id && (
              <div className="relative">
                <button
                  onClick={() =>
                    setMenuOpen(menuOpen === comment.id ? null : comment.id)
                  }
                  className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#f2f2f2]"
                >
                  <MoreVertical size={16} className="text-[#606060]" />
                </button>
                {menuOpen === comment.id && (
                  <div className="absolute right-0 top-8 w-32 rounded-lg border border-[#e5e5e5] bg-white py-1 shadow-md">
                    <button
                      onClick={() => handleEdit(comment.id)}
                      className="flex w-full items-center gap-2 px-3 py-1.5 text-sm text-[#0f0f0f] hover:bg-[#f2f2f2]"
                    >
                      <Edit2 size={14} />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(comment.id)}
                      className="flex w-full items-center gap-2 px-3 py-1.5 text-sm text-[#cc0000] hover:bg-[#f2f2f2]"
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
