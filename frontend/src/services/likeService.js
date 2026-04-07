import api from "@/lib/api";

export const likeService = {
  async likeVideo(videoId) {
    const response = await api.post(`/likes/${videoId}`);
    return response.data;
  },

  async unlikeVideo(videoId) {
    const response = await api.delete(`/likes/${videoId}`);
    return response.data;
  },

  async getLikeStatus(videoId) {
    const response = await api.get(`/likes/${videoId}/status`);
    return response.data;
  },
};
