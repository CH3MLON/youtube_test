// =============================================================
// Mock data for frontend-first development.
// Replace with real API calls via services/ when backend is ready.
// =============================================================

// ---------- Thumbnail color palette (gradient placeholders) ----------
const thumbColors = [
  ["#4f46e5", "#7c3aed"],
  ["#0891b2", "#06b6d4"],
  ["#d97706", "#f59e0b"],
  ["#dc2626", "#ef4444"],
  ["#059669", "#10b981"],
  ["#7c3aed", "#a855f7"],
  ["#2563eb", "#3b82f6"],
  ["#e11d48", "#f43f5e"],
  ["#0d9488", "#14b8a6"],
  ["#ca8a04", "#eab308"],
  ["#9333ea", "#c084fc"],
  ["#ea580c", "#f97316"],
];

export function getThumbnailGradient(id) {
  const pair = thumbColors[(id - 1) % thumbColors.length];
  return `linear-gradient(135deg, ${pair[0]}, ${pair[1]})`;
}

// ---------- Users ----------
export const mockUsers = [
  {
    id: 1,
    username: "techcreator",
    email: "tech@example.com",
    avatar_url: null,
    created_at: "2024-01-15T10:00:00Z",
  },
  {
    id: 2,
    username: "musicfan",
    email: "music@example.com",
    avatar_url: null,
    created_at: "2024-02-20T14:30:00Z",
  },
  {
    id: 3,
    username: "travelvlogger",
    email: "travel@example.com",
    avatar_url: null,
    created_at: "2024-03-05T09:15:00Z",
  },
  {
    id: 4,
    username: "cookinglover",
    email: "cook@example.com",
    avatar_url: null,
    created_at: "2024-04-10T16:45:00Z",
  },
];

// ---------- Channels ----------
export const mockChannels = [
  {
    id: 1,
    user_id: 1,
    name: "Tech Insights",
    handle: "techinsights",
    description:
      "Daily tech reviews, tutorials, and deep-dives into modern web development.",
    avatar_url: null,
    banner_url: null,
    subscribers_count: 15400,
    created_at: "2024-01-15T10:00:00Z",
  },
  {
    id: 2,
    user_id: 2,
    name: "Melody Studio",
    handle: "melodystudio",
    description:
      "Original compositions, music theory breakdowns, and production tips.",
    avatar_url: null,
    banner_url: null,
    subscribers_count: 8720,
    created_at: "2024-02-20T14:30:00Z",
  },
  {
    id: 3,
    user_id: 3,
    name: "Wanderlust Diaries",
    handle: "wanderlustdiaries",
    description:
      "Travel vlogs from around the world. Budget tips, hidden gems, and cultural experiences.",
    avatar_url: null,
    banner_url: null,
    subscribers_count: 32100,
    created_at: "2024-03-05T09:15:00Z",
  },
  {
    id: 4,
    user_id: 4,
    name: "Kitchen Chronicles",
    handle: "kitchenchronicles",
    description:
      "Quick recipes, cooking hacks, and meal prep ideas for busy people.",
    avatar_url: null,
    banner_url: null,
    subscribers_count: 21500,
    created_at: "2024-04-10T16:45:00Z",
  },
];

// ---------- Videos ----------
export const mockVideos = [
  {
    id: 1,
    channel_id: 1,
    title: "Building a Full-Stack App in 2024",
    description:
      "Learn how to build a modern full-stack application using Next.js and FastAPI. We cover project setup, authentication, database design, and deployment.",
    video_url: "/sample.mp4",
    thumbnail_url: null,
    visibility: "public",
    views_count: 24500,
    likes_count: 1230,
    created_at: "2024-03-10T08:00:00Z",
    channel: {
      id: 1,
      name: "Tech Insights",
      handle: "techinsights",
      avatar_url: null,
    },
  },
  {
    id: 2,
    channel_id: 1,
    title: "React Server Components Explained",
    description:
      "A comprehensive guide to understanding React Server Components. What they are, how they work, and when to use them.",
    video_url: "/sample.mp4",
    thumbnail_url: null,
    visibility: "public",
    views_count: 18200,
    likes_count: 945,
    created_at: "2024-03-15T12:00:00Z",
    channel: {
      id: 1,
      name: "Tech Insights",
      handle: "techinsights",
      avatar_url: null,
    },
  },
  {
    id: 3,
    channel_id: 2,
    title: "How to Write a Song from Scratch",
    description:
      "Step-by-step songwriting tutorial covering melody, harmony, lyrics, and arrangement. No prior experience needed!",
    video_url: "/sample.mp4",
    thumbnail_url: null,
    visibility: "public",
    views_count: 9800,
    likes_count: 567,
    created_at: "2024-03-20T15:30:00Z",
    channel: {
      id: 2,
      name: "Melody Studio",
      handle: "melodystudio",
      avatar_url: null,
    },
  },
  {
    id: 4,
    channel_id: 3,
    title: "48 Hours in Tokyo on a Budget",
    description:
      "Exploring Tokyo without breaking the bank. Street food, free attractions, and capsule hotels. Full budget breakdown included.",
    video_url: "/sample.mp4",
    thumbnail_url: null,
    visibility: "public",
    views_count: 67300,
    likes_count: 4120,
    created_at: "2024-04-01T09:00:00Z",
    channel: {
      id: 3,
      name: "Wanderlust Diaries",
      handle: "wanderlustdiaries",
      avatar_url: null,
    },
  },
  {
    id: 5,
    channel_id: 4,
    title: "15-Minute Meals for Busy Weeknights",
    description:
      "Five quick and delicious dinner recipes that you can prepare in 15 minutes or less. Perfect for busy schedules.",
    video_url: "/sample.mp4",
    thumbnail_url: null,
    visibility: "public",
    views_count: 42100,
    likes_count: 2890,
    created_at: "2024-04-05T11:00:00Z",
    channel: {
      id: 4,
      name: "Kitchen Chronicles",
      handle: "kitchenchronicles",
      avatar_url: null,
    },
  },
  {
    id: 6,
    channel_id: 1,
    title: "Tailwind CSS v4 - What Changed",
    description:
      "Everything you need to know about Tailwind CSS v4. New features, breaking changes, and migration guide.",
    video_url: "/sample.mp4",
    thumbnail_url: null,
    visibility: "public",
    views_count: 31400,
    likes_count: 1760,
    created_at: "2024-04-08T14:00:00Z",
    channel: {
      id: 1,
      name: "Tech Insights",
      handle: "techinsights",
      avatar_url: null,
    },
  },
  {
    id: 7,
    channel_id: 3,
    title: "Backpacking Through Southeast Asia",
    description:
      "A 30-day backpacking journey through Thailand, Vietnam, and Cambodia. Route planning, costs, and cultural tips.",
    video_url: "/sample.mp4",
    thumbnail_url: null,
    visibility: "public",
    views_count: 55600,
    likes_count: 3450,
    created_at: "2024-04-12T10:00:00Z",
    channel: {
      id: 3,
      name: "Wanderlust Diaries",
      handle: "wanderlustdiaries",
      avatar_url: null,
    },
  },
  {
    id: 8,
    channel_id: 2,
    title: "Music Theory for Beginners",
    description:
      "Understanding scales, chords, and rhythm. Everything a beginner needs to start making music.",
    video_url: "/sample.mp4",
    thumbnail_url: null,
    visibility: "public",
    views_count: 14300,
    likes_count: 820,
    created_at: "2024-04-15T16:00:00Z",
    channel: {
      id: 2,
      name: "Melody Studio",
      handle: "melodystudio",
      avatar_url: null,
    },
  },
  {
    id: 9,
    channel_id: 4,
    title: "Homemade Pasta from Scratch",
    description:
      "Learn to make fresh pasta at home with just flour and eggs. Includes recipes for three classic sauces.",
    video_url: "/sample.mp4",
    thumbnail_url: null,
    visibility: "public",
    views_count: 28900,
    likes_count: 1980,
    created_at: "2024-04-18T13:00:00Z",
    channel: {
      id: 4,
      name: "Kitchen Chronicles",
      handle: "kitchenchronicles",
      avatar_url: null,
    },
  },
  {
    id: 10,
    channel_id: 1,
    title: "Docker for Web Developers",
    description:
      "Practical Docker guide for frontend and backend developers. Containers, images, compose, and production deployment.",
    video_url: "/sample.mp4",
    thumbnail_url: null,
    visibility: "public",
    views_count: 19700,
    likes_count: 1100,
    created_at: "2024-04-22T08:30:00Z",
    channel: {
      id: 1,
      name: "Tech Insights",
      handle: "techinsights",
      avatar_url: null,
    },
  },
  {
    id: 11,
    channel_id: 3,
    title: "Hidden Gems of Portugal",
    description:
      "Beyond Lisbon and Porto - discovering the lesser-known towns, beaches, and landscapes of Portugal.",
    video_url: "/sample.mp4",
    thumbnail_url: null,
    visibility: "public",
    views_count: 38200,
    likes_count: 2340,
    created_at: "2024-04-25T11:00:00Z",
    channel: {
      id: 3,
      name: "Wanderlust Diaries",
      handle: "wanderlustdiaries",
      avatar_url: null,
    },
  },
  {
    id: 12,
    channel_id: 2,
    title: "Producing Beats at Home",
    description:
      "How to set up a home studio on a budget and start producing professional-sounding beats.",
    video_url: "/sample.mp4",
    thumbnail_url: null,
    visibility: "public",
    views_count: 11500,
    likes_count: 690,
    created_at: "2024-04-28T14:30:00Z",
    channel: {
      id: 2,
      name: "Melody Studio",
      handle: "melodystudio",
      avatar_url: null,
    },
  },
];

// ---------- Comments ----------
export const mockComments = [
  {
    id: 1,
    video_id: 1,
    user_id: 2,
    content: "Great tutorial! Really helped me understand the full-stack flow.",
    created_at: "2024-03-11T09:00:00Z",
    user: { id: 2, username: "musicfan", avatar_url: null },
  },
  {
    id: 2,
    video_id: 1,
    user_id: 3,
    content: "Can you make a follow-up covering testing and CI/CD?",
    created_at: "2024-03-11T11:30:00Z",
    user: { id: 3, username: "travelvlogger", avatar_url: null },
  },
  {
    id: 3,
    video_id: 1,
    user_id: 4,
    content: "This is exactly what I was looking for. Subscribed!",
    created_at: "2024-03-12T08:00:00Z",
    user: { id: 4, username: "cookinglover", avatar_url: null },
  },
  {
    id: 4,
    video_id: 4,
    user_id: 1,
    content: "Tokyo is amazing! Your budget tips saved me so much money on my trip.",
    created_at: "2024-04-02T10:00:00Z",
    user: { id: 1, username: "techcreator", avatar_url: null },
  },
  {
    id: 5,
    video_id: 4,
    user_id: 4,
    content: "Adding this to my travel bucket list right now!",
    created_at: "2024-04-02T14:00:00Z",
    user: { id: 4, username: "cookinglover", avatar_url: null },
  },
  {
    id: 6,
    video_id: 5,
    user_id: 1,
    content: "Made the chicken stir-fry last night. Absolutely delicious!",
    created_at: "2024-04-06T19:00:00Z",
    user: { id: 1, username: "techcreator", avatar_url: null },
  },
  {
    id: 7,
    video_id: 5,
    user_id: 3,
    content: "More meal prep content please!",
    created_at: "2024-04-07T08:00:00Z",
    user: { id: 3, username: "travelvlogger", avatar_url: null },
  },
];

// ---------- Playlists ----------
export const mockPlaylists = [
  {
    id: 1,
    user_id: 1,
    title: "Web Dev Must Watch",
    description: "Essential web development tutorials and guides",
    created_at: "2024-03-15T10:00:00Z",
    video_count: 4,
    videos: [
      mockVideos[0],
      mockVideos[1],
      mockVideos[5],
      mockVideos[9],
    ],
  },
  {
    id: 2,
    user_id: 2,
    title: "Travel Inspiration",
    description: "Amazing travel vlogs to fuel wanderlust",
    created_at: "2024-04-01T10:00:00Z",
    video_count: 3,
    videos: [
      mockVideos[3],
      mockVideos[6],
      mockVideos[10],
    ],
  },
  {
    id: 3,
    user_id: 1,
    title: "Cooking Ideas",
    description: "Quick and easy recipes to try",
    created_at: "2024-04-10T10:00:00Z",
    video_count: 2,
    videos: [
      mockVideos[4],
      mockVideos[8],
    ],
  },
];

// ---------- Helpers ----------
export function formatViews(count) {
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M`;
  if (count >= 1_000) return `${(count / 1_000).toFixed(1)}K`;
  return String(count);
}

export function formatTimeAgo(dateString) {
  const seconds = Math.floor(
    (new Date() - new Date(dateString)) / 1000
  );
  const intervals = [
    { label: "year", seconds: 31536000 },
    { label: "month", seconds: 2592000 },
    { label: "week", seconds: 604800 },
    { label: "day", seconds: 86400 },
    { label: "hour", seconds: 3600 },
    { label: "minute", seconds: 60 },
  ];
  for (const interval of intervals) {
    const count = Math.floor(seconds / interval.seconds);
    if (count >= 1) {
      return `${count} ${interval.label}${count > 1 ? "s" : ""} ago`;
    }
  }
  return "Just now";
}

export function formatSubscribers(count) {
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M subscribers`;
  if (count >= 1_000) return `${(count / 1_000).toFixed(1)}K subscribers`;
  return `${count} subscribers`;
}

export function getInitials(name) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}
