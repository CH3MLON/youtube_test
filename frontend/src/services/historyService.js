import api from "@/lib/api";

export const historyService = {
  async recordWatch(videoId) {
    const response = await api.post("/history", { video_id: videoId });
    return response.data;
  },

  async getHistory() {
    const response = await api.get("/history");
    return response.data;
  },
};
