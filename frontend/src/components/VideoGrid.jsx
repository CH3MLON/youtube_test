import VideoCard from "./VideoCard";

export default function VideoGrid({ videos = [], horizontal = false }) {
  if (videos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#f2f2f2]">
          <svg viewBox="0 0 24 24" fill="#909090" className="h-10 w-10">
            <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8 12.5v-9l6 4.5-6 4.5z" />
          </svg>
        </div>
        <p className="text-sm text-[#606060]">No videos found</p>
      </div>
    );
  }

  if (horizontal) {
    return (
      <div className="flex flex-col gap-2">
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} horizontal />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {videos.map((video) => (
        <VideoCard key={video.id} video={video} />
      ))}
    </div>
  );
}
