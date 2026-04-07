import api from "@/lib/api";

export const videoService = {
  async getHomeFeed(skip = 0, limit = 20) {
    const response = await api.get("/videos", { params: { skip, limit } });
    return response.data;
  },

  async getVideo(id) {
    const response = await api.get(`/videos/${id}`);
    return response.data;
  },

  async uploadVideo(formData) {
    const response = await api.post("/videos", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  async updateVideo(id, data) {
    const response = await api.put(`/videos/${id}`, data);
    return response.data;
  },

  async deleteVideo(id) {
    const response = await api.delete(`/videos/${id}`);
    return response.data;
  },

  async getChannelVideos(channelId) {
    const response = await api.get(`/channels/${channelId}/videos`);
    return response.data;
  },

  async getMyVideos() {
    const response = await api.get("/videos/me");
    return response.data;
  },
};
