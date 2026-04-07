import api from "@/lib/api";

export const commentService = {
  async getComments(videoId) {
    const response = await api.get("/comments", {
      params: { video_id: videoId },
    });
    return response.data;
  },

  async createComment(videoId, content) {
    const response = await api.post("/comments", {
      video_id: videoId,
      content,
    });
    return response.data;
  },

  async updateComment(id, content) {
    const response = await api.put(`/comments/${id}`, { content });
    return response.data;
  },

  async deleteComment(id) {
    const response = await api.delete(`/comments/${id}`);
    return response.data;
  },
};
