import { apiRequest } from "./apiClient";

export const getProfileOverview = () =>
  apiRequest("/analytics/profile", "GET", null, true);

export const getDashboardOverview = () =>
  apiRequest("/analytics/dashboard", "GET", null, true);

export const updateDailyGoal = (target) =>
  apiRequest("/analytics/daily-goal", "PUT", { target }, true);

export const getRecentTopics = () =>
  apiRequest("/analytics/recent-topics", "GET", null, true);

export const getWeakTopics = () =>
  apiRequest("/analytics/weak-topics", "GET", null, true);

export const getUserRank = () =>
  apiRequest("/analytics/get_rank", "GET", null, true);

export const getInsight = () =>
  apiRequest("/analytics/getInsight", "GET", null, true);
