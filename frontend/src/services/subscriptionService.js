import api from "@/lib/api";

export const subscriptionService = {
  async subscribe(channelId) {
    const response = await api.post(`/subscriptions/${channelId}`);
    return response.data;
  },

  async unsubscribe(channelId) {
    const response = await api.delete(`/subscriptions/${channelId}`);
    return response.data;
  },

  async getSubscriptions() {
    const response = await api.get("/subscriptions");
    return response.data;
  },

  async getSubscriptionFeed() {
    const response = await api.get("/subscriptions/feed");
    return response.data;
  },

  async getSubscriptionStatus(channelId) {
    const response = await api.get(`/subscriptions/${channelId}/status`);
    return response.data;
  },
};
