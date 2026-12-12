import { apiRequest } from "./apiClient";

/**
 * Fetch all available companies and their configured test categories
 */
export const getCompanies = () =>
  apiRequest("/mock/companies", "GET", null, true);

/**
 * Fetch single company details and test categories
 */
export const getCompanyDetails = (companyId) =>
  apiRequest(`/mock/companies/${companyId}`, "GET", null, true);

/**
 * Generate a new mock attempt for a company & test category
 */
export const generateMock = (companyId, mockConfigId = null, categorySlug = null) =>
  apiRequest(
    "/mock/generate",
    "POST",
    {
      companyId,
      ...(mockConfigId ? { mockConfigId } : {}),
      ...(categorySlug ? { categorySlug } : {}),
    },
    true
  );

/**
 * Fetch user's previous mock attempts
 */
export const getMockHistory = () =>
  apiRequest("/mock/history", "GET", null, true);

/**
 * Initialize/Resume the mock and get the synchronized timer
 */
export const startMock = (id) =>
  apiRequest(`/mock/${id}/start`, "GET", null, true);

/**
 * Submit the final answers
 */
export const submitMock = (id, answers) =>
  apiRequest(`/mock/${id}/submit`, "POST", { answers }, true);

/**
 * Fetch full mock result with topic/section analytics & answer review
 */
export const getMockResult = (id) =>
  apiRequest(`/mock/${id}/result`, "GET", null, true);

/**
 * Admin: fetch available sections & update a company's mock configuration
 */
export const getMockAdminSections = () =>
  apiRequest("/mock/admin/sections", "GET", null, true);

export const updateAdminMockConfig = (mockConfigId, payload) =>
  apiRequest(`/mock/admin/config/${mockConfigId}`, "PUT", payload, true);
