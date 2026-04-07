"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Upload, X } from "lucide-react";

export default function UploadForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    visibility: "public",
  });
  const [videoFile, setVideoFile] = useState(null);
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!videoFile) {
      setError("Please select a video file");
      return;
    }
    if (!formData.title.trim()) {
      setError("Please enter a title");
      return;
    }

    setUploading(true);

    // Simulate upload (replace with real API call when backend is ready)
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      alert("Video uploaded successfully! (mock)");
      router.push("/dashboard");
    } catch {
      setError("Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-2xl rounded-xl border border-[#e5e5e5] bg-white p-6"
    >
      <h2 className="mb-6 text-xl font-bold text-[#0f0f0f]">Upload video</h2>

      {error && (
        <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-[#cc0000]">
          {error}
        </div>
      )}

      {/* Video file */}
      <div className="mb-6">
        <label className="mb-2 block text-sm font-medium text-[#0f0f0f]">
          Video file
        </label>
        {!videoFile ? (
          <label
            className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#ccc] bg-[#fafafa] py-12 hover:border-[#065fd4]"
            id="video-upload-area"
          >
            <Upload size={40} className="mb-3 text-[#909090]" />
            <p className="text-sm font-medium text-[#0f0f0f]">
              Click to select video
            </p>
            <p className="mt-1 text-xs text-[#606060]">
              MP4, WebM, or OGG (max 500MB)
            </p>
            <input
              type="file"
              accept="video/*"
              onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
              className="hidden"
            />
          </label>
        ) : (
          <div className="flex items-center gap-3 rounded-lg border border-[#e5e5e5] bg-[#fafafa] p-3">
            <div className="flex-1">
              <p className="text-sm font-medium text-[#0f0f0f]">
                {videoFile.name}
              </p>
              <p className="text-xs text-[#606060]">
                {(videoFile.size / 1024 / 1024).toFixed(1)} MB
              </p>
            </div>
            <button
              type="button"
              onClick={() => setVideoFile(null)}
              className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#e5e5e5]"
            >
              <X size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Thumbnail */}
      <div className="mb-6">
        <label className="mb-2 block text-sm font-medium text-[#0f0f0f]">
          Thumbnail (optional)
        </label>
        {!thumbnailFile ? (
          <label className="flex cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-[#ccc] bg-[#fafafa] py-6 hover:border-[#065fd4]">
            <p className="text-sm text-[#606060]">Click to upload thumbnail</p>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setThumbnailFile(e.target.files?.[0] || null)}
              className="hidden"
            />
          </label>
        ) : (
          <div className="flex items-center gap-3 rounded-lg border border-[#e5e5e5] bg-[#fafafa] p-3">
            <p className="flex-1 text-sm text-[#0f0f0f]">
              {thumbnailFile.name}
            </p>
            <button
              type="button"
              onClick={() => setThumbnailFile(null)}
              className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#e5e5e5]"
            >
              <X size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Title */}
      <div className="mb-4">
        <label className="mb-2 block text-sm font-medium text-[#0f0f0f]">
          Title
        </label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter video title"
          className="w-full rounded-lg border border-[#e5e5e5] px-3 py-2.5 text-sm text-[#0f0f0f] outline-none focus:border-[#065fd4]"
          maxLength={100}
          id="video-title-input"
        />
        <p className="mt-1 text-xs text-[#606060]">
          {formData.title.length}/100
        </p>
      </div>

      {/* Description */}
      <div className="mb-4">
        <label className="mb-2 block text-sm font-medium text-[#0f0f0f]">
          Description
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Tell viewers about your video"
          rows={5}
          className="w-full resize-none rounded-lg border border-[#e5e5e5] px-3 py-2.5 text-sm text-[#0f0f0f] outline-none focus:border-[#065fd4]"
          maxLength={5000}
          id="video-desc-input"
        />
        <p className="mt-1 text-xs text-[#606060]">
          {formData.description.length}/5000
        </p>
      </div>

      {/* Visibility */}
      <div className="mb-6">
        <label className="mb-2 block text-sm font-medium text-[#0f0f0f]">
          Visibility
        </label>
        <select
          name="visibility"
          value={formData.visibility}
          onChange={handleChange}
          className="w-full rounded-lg border border-[#e5e5e5] px-3 py-2.5 text-sm text-[#0f0f0f] outline-none focus:border-[#065fd4]"
          id="video-visibility-select"
        >
          <option value="public">Public</option>
          <option value="unlisted">Unlisted</option>
          <option value="private">Private</option>
        </select>
      </div>

      {/* Submit */}
      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-full px-4 py-2.5 text-sm font-medium text-[#606060] hover:bg-[#f2f2f2]"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={uploading}
          className="rounded-full bg-[#065fd4] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#0556bf] disabled:cursor-not-allowed disabled:opacity-50"
          id="upload-submit-btn"
        >
          {uploading ? "Uploading..." : "Upload"}
        </button>
      </div>
    </form>
  );
}
