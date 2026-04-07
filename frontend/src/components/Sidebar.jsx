"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Compass,
  PlaySquare,
  Clock,
  ThumbsUp,
  ListVideo,
  LayoutDashboard,
  Flame,
  Music,
  Gamepad2,
  Film,
} from "lucide-react";

const mainLinks = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/search?q=trending", icon: Flame, label: "Trending" },
  { href: "/search?q=music", icon: Music, label: "Music" },
  { href: "/search?q=gaming", icon: Gamepad2, label: "Gaming" },
  { href: "/search?q=films", icon: Film, label: "Films" },
];

const userLinks = [
  { href: "/history", icon: Clock, label: "History" },
  { href: "/playlist/1", icon: ListVideo, label: "Playlists" },
  { href: "/dashboard", icon: LayoutDashboard, label: "Your videos" },
];

export default function Sidebar({ isOpen }) {
  const pathname = usePathname();

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" />
      )}

      <aside
        className={`fixed left-0 top-14 z-40 h-[calc(100vh-56px)] overflow-y-auto border-r border-[#e5e5e5] bg-white transition-all duration-200 ${
          isOpen ? "w-56" : "w-[72px]"
        }`}
      >
        <nav className="flex flex-col py-3">
          {/* Main navigation */}
          <div className="mb-3 border-b border-[#e5e5e5] pb-3">
            {mainLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-5 rounded-lg px-3 py-2 mx-2 text-sm ${
                    isActive
                      ? "bg-[#f2f2f2] font-medium text-[#0f0f0f]"
                      : "text-[#0f0f0f] hover:bg-[#f2f2f2]"
                  } ${isOpen ? "" : "flex-col gap-1 px-1 py-3 text-[10px]"}`}
                  id={`sidebar-${link.label.toLowerCase()}`}
                >
                  <link.icon size={isOpen ? 20 : 18} />
                  <span className={isOpen ? "" : "text-center"}>
                    {link.label}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* User section */}
          {isOpen && (
            <div className="mb-3">
              <h3 className="px-5 py-1 text-sm font-medium text-[#606060]">
                You
              </h3>
              {userLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center gap-5 rounded-lg px-3 py-2 mx-2 text-sm ${
                      isActive
                        ? "bg-[#f2f2f2] font-medium text-[#0f0f0f]"
                        : "text-[#0f0f0f] hover:bg-[#f2f2f2]"
                    }`}
                    id={`sidebar-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <link.icon size={20} />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </div>
          )}

          {/* Collapsed user icons */}
          {!isOpen && (
            <div>
              {userLinks.slice(0, 2).map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex flex-col items-center gap-1 rounded-lg px-1 py-3 mx-2 text-[10px] ${
                      isActive
                        ? "bg-[#f2f2f2] font-medium text-[#0f0f0f]"
                        : "text-[#0f0f0f] hover:bg-[#f2f2f2]"
                    }`}
                  >
                    <link.icon size={18} />
                    <span className="text-center">{link.label}</span>
                  </Link>
                );
              })}
            </div>
          )}
        </nav>
      </aside>
    </>
  );
}
