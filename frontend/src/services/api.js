const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');

async function request(path, options) {
  const response = await fetch(`${API_BASE_URL}/api${path}`, options);
  if (!response.ok) {
    const error = new Error(
      response.status === 401 ? 'Admin token is invalid.' : `Request failed (${response.status}).`
    );
    error.status = response.status;
    throw error;
  }
  return response;
}

export const api = {
  async createChatSession(signal) {
    const response = await request('/chat/session', { method: 'POST', cache: 'no-store', signal });
    return (await response.json()).session_id;
  },

  streamChat(message, sessionId, signal) {
    return request('/chat/stream', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, session_id: sessionId }),
      signal,
    });
  },

  async uploadDocument(file, token, isPublic) {
    const body = new FormData();
    body.append('file', file);
    const response = await request(`/upload?public=${isPublic}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body,
    });
    return response.json();
  },

  async getDocuments(token) {
    const response = await request('/documents', {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    });
    return response.json();
  },

  deleteDocument(filename, token) {
    return request(`/documents/${encodeURIComponent(filename)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  },
};
