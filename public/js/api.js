// ============================================================
//  public/js/api.js  –  API helper (all fetch calls go here)
// ============================================================

const api = {

  // Base URL for all API calls (empty string = relative paths, works everywhere)
  BASE: '',

  // ── Helper: get auth token from localStorage ──
  _token() {
    return localStorage.getItem('wm_token');
  },

  // ── Helper: build common headers ──
  _headers(extra = {}) {
    const headers = { 'Content-Type': 'application/json', ...extra };
    const token = this._token();
    if (token) headers['Authorization'] = `Bearer ${token}`;
    return headers;
  },

  // ── Helper: handle response and errors ──
  async _handleResponse(res) {
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(data.message || `Request failed (${res.status})`);
      throw err;
    }
    return data;
  },

  // ── GET request ──
  async get(path) {
    const res = await fetch(this.BASE + path, {
      method: 'GET',
      headers: this._headers()
    });
    return this._handleResponse(res);
  },

  // ── POST request (JSON body) ──
  async post(path, body) {
    const res = await fetch(this.BASE + path, {
      method: 'POST',
      headers: this._headers(),
      body: JSON.stringify(body)
    });
    return this._handleResponse(res);
  },

  // ── POST request (FormData — for file uploads) ──
  async postForm(path, formData) {
    // Do NOT set Content-Type for FormData; browser sets it automatically with boundary
    const headers = {};
    const token = this._token();
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const res = await fetch(this.BASE + path, {
      method: 'POST',
      headers,
      body: formData
    });
    return this._handleResponse(res);
  },

  // ── PATCH request ──
  async patch(path, body) {
    const res = await fetch(this.BASE + path, {
      method: 'PATCH',
      headers: this._headers(),
      body: JSON.stringify(body)
    });
    return this._handleResponse(res);
  },

  // ── PUT request ──
  async put(path, body) {
    const res = await fetch(this.BASE + path, {
      method: 'PUT',
      headers: this._headers(),
      body: JSON.stringify(body)
    });
    return this._handleResponse(res);
  },

  // ── DELETE request ──
  async delete(path) {
    const res = await fetch(this.BASE + path, {
      method: 'DELETE',
      headers: this._headers()
    });
    return this._handleResponse(res);
  }
};
