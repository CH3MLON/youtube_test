import api from "@/lib/api";

export const playlistService = {
  async getMyPlaylists() {
    const response = await api.get("/playlists");
    return response.data;
  },

  async getPlaylist(id) {
    const response = await api.get(`/playlists/${id}`);
    return response.data;
  },

  async createPlaylist(title, description) {
    const response = await api.post("/playlists", { title, description });
    return response.data;
  },

  async updatePlaylist(id, data) {
    const response = await api.put(`/playlists/${id}`, data);
    return response.data;
  },

  async deletePlaylist(id) {
    const response = await api.delete(`/playlists/${id}`);
    return response.data;
  },

  async addVideoToPlaylist(playlistId, videoId) {
    const response = await api.post(`/playlists/${playlistId}/videos`, {
      video_id: videoId,
    });
    return response.data;
  },

  async removeVideoFromPlaylist(playlistId, videoId) {
    const response = await api.delete(
      `/playlists/${playlistId}/videos/${videoId}`
    );
    return response.data;
  },
};
