import api from "@/lib/api";

export const channelService = {
  async createChannel(data) {
    const response = await api.post("/channels", data);
    return response.data;
  },

  async getChannelByHandle(handle) {
    const response = await api.get(`/channels/${handle}`);
    return response.data;
  },

  async updateChannel(id, data) {
    const response = await api.put(`/channels/${id}`, data);
    return response.data;
  },

  async getChannelVideos(id) {
    const response = await api.get(`/channels/${id}/videos`);
    return response.data;
  },
};
