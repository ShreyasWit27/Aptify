import { apiRequest } from "./apiClient";

export const getSyllabusProgress = () =>
  apiRequest("/syllabus-progress", "GET", null, true);

export const toggleSyllabusTopic = (topicSlug, completed) =>
  apiRequest("/syllabus-progress/toggle", "POST", { topicSlug, completed }, true);
