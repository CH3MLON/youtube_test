"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import {
  Search,
  Menu,
  Upload,
  Bell,
  User,
  LogOut,
  LayoutDashboard,
  History,
  ListVideo,
} from "lucide-react";

export default function Navbar({ onToggleSidebar }) {
  const { user, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [showUserMenu, setShowUserMenu] = useState(false);
  const router = useRouter();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex h-14 items-center justify-between border-b border-[#e5e5e5] bg-white px-4">
      {/* Left: Menu + Logo */}
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#f2f2f2]"
          aria-label="Toggle sidebar"
          id="sidebar-toggle"
        >
          <Menu size={20} />
        </button>
        <Link
          href="/"
          className="flex items-center gap-1 text-lg font-bold tracking-tight text-[#0f0f0f]"
          id="logo-link"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#cc0000]">
            <svg
              viewBox="0 0 24 24"
              fill="white"
              className="h-4 w-4"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          <span>ViewTube</span>
        </Link>
      </div>

      {/* Center: Search bar */}
      <form
        onSubmit={handleSearch}
        className="mx-4 hidden max-w-xl flex-1 sm:flex"
      >
        <div className="flex w-full">
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-10 w-full rounded-l-full border border-[#ccc] bg-white px-4 text-sm text-[#0f0f0f] outline-none placeholder:text-[#888] focus:border-[#065fd4] focus:shadow-inner"
            id="search-input"
          />
          <button
            type="submit"
            className="flex h-10 w-16 items-center justify-center rounded-r-full border border-l-0 border-[#ccc] bg-[#f8f8f8] hover:bg-[#f0f0f0]"
            id="search-button"
          >
            <Search size={18} className="text-[#606060]" />
          </button>
        </div>
      </form>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        {user ? (
          <>
            <Link
              href="/upload"
              className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#f2f2f2]"
              title="Upload"
              id="upload-link"
            >
              <Upload size={20} className="text-[#606060]" />
            </Link>
            <button
              className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#f2f2f2]"
              title="Notifications"
              id="notifications-btn"
            >
              <Bell size={20} className="text-[#606060]" />
            </button>
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#065fd4] text-sm font-medium text-white"
                id="user-menu-btn"
              >
                {user.username?.[0]?.toUpperCase() || "U"}
              </button>
              {showUserMenu && (
                <div className="absolute right-0 top-10 w-56 rounded-xl border border-[#e5e5e5] bg-white py-2 shadow-lg">
                  <div className="border-b border-[#e5e5e5] px-4 py-3">
                    <p className="text-sm font-medium text-[#0f0f0f]">
                      {user.username}
                    </p>
                    <p className="text-xs text-[#606060]">{user.email}</p>
                  </div>
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-3 px-4 py-2 text-sm text-[#0f0f0f] hover:bg-[#f2f2f2]"
                    onClick={() => setShowUserMenu(false)}
                    id="dashboard-menu-link"
                  >
                    <LayoutDashboard size={18} />
                    Creator Dashboard
                  </Link>
                  <Link
                    href="/history"
                    className="flex items-center gap-3 px-4 py-2 text-sm text-[#0f0f0f] hover:bg-[#f2f2f2]"
                    onClick={() => setShowUserMenu(false)}
                    id="history-menu-link"
                  >
                    <History size={18} />
                    Watch History
                  </Link>
                  <Link
                    href="/playlist/1"
                    className="flex items-center gap-3 px-4 py-2 text-sm text-[#0f0f0f] hover:bg-[#f2f2f2]"
                    onClick={() => setShowUserMenu(false)}
                    id="playlists-menu-link"
                  >
                    <ListVideo size={18} />
                    Playlists
                  </Link>
                  <div className="border-t border-[#e5e5e5]">
                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        logout();
                      }}
                      className="flex w-full items-center gap-3 px-4 py-2 text-sm text-[#0f0f0f] hover:bg-[#f2f2f2]"
                      id="logout-btn"
                    >
                      <LogOut size={18} />
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <Link
            href="/login"
            className="flex items-center gap-2 rounded-full border border-[#ccc] px-3 py-1.5 text-sm font-medium text-[#065fd4] hover:bg-[#def1ff]"
            id="signin-link"
          >
            <User size={18} />
            Sign in
          </Link>
        )}
      </div>
    </header>
  );
}
