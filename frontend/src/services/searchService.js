import api from "@/lib/api";

export const searchService = {
  async search(query) {
    const response = await api.get("/search", { params: { q: query } });
    return response.data;
  },
};
