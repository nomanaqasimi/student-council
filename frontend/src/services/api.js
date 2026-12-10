/**
 * Centralized API Client Configuration
 * Reads VITE_API_URL from environment and handles Render free-tier cold starts.
 */

const RAW_BASE_URL =
  import.meta.env.VITE_API_URL ||
  import.meta.env.VITE_API_BASE_URL ||
  'http://127.0.0.1:5000';

const trimmedRoot = RAW_BASE_URL.replace(/\/+$/, '');
export const API_BASE_URL = trimmedRoot.endsWith('/api/v1')
  ? trimmedRoot
  : `${trimmedRoot}/api/v1`;

const DEFAULT_TIMEOUT_MS = 65000;

export const apiClient = async (endpoint, options = {}) => {
  const {
    body,
    headers = {},
    timeoutMs = DEFAULT_TIMEOUT_MS,
    ...customConfig
  } = options;

  const token = sessionStorage.getItem('auth_token');
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  const config = {
    method: options.method || (body ? 'POST' : 'GET'),
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    signal: controller.signal,
    ...customConfig,
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      if (response.status === 429) {
        throw new Error(
          data?.message || 'Too many requests. Please wait a few minutes and try again.'
        );
      }
      throw new Error(
        data?.message || `Request failed with status ${response.status}`
      );
    }

    return data;
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error(
        'Server response timed out. Render free-tier instances can take up to 50 seconds to wake up — please try again.'
      );
    }
    if (error instanceof TypeError) {
      throw new Error(
        'Unable to reach the backend server. If this is the first request, Render may still be waking up, or CORS may need your frontend URL in CLIENT_URL.'
      );
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
};

/**
 * Silent health ping to wake up Render free-tier container early on page load.
 */
export const warmUpBackend = async () => {
  try {
    await apiClient('/health', { method: 'GET', timeoutMs: 65000 });
  } catch {
    // Ignore errors during background warm-up
  }
};
