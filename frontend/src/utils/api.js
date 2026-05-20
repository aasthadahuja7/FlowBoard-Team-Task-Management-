// Premium Full-Stack API Interface Client

const API_BASE = '/api';

/**
 * Perform a generic, authorized HTTP request
 */
async function request(path, options = {}) {
  const token = localStorage.getItem('flowboard_token');
  
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...options.headers
  };

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'An API request error occurred');
  }

  return data;
}

export const api = {
  // Authentication & Profile Services
  auth: {
    async login(email, password) {
      const data = await request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
      if (data.token) {
        localStorage.setItem('flowboard_token', data.token);
      }
      return data;
    },

    async register(userData) {
      const data = await request('/auth/register', {
        method: 'POST',
        body: JSON.stringify(userData)
      });
      if (data.token) {
        localStorage.setItem('flowboard_token', data.token);
      }
      return data;
    },

    async me() {
      return await request('/auth/me');
    },

    async getUsers() {
      return await request('/auth/users');
    },

    async updateStatus(status) {
      return await request('/auth/status', {
        method: 'POST',
        body: JSON.stringify({ status })
      });
    },

    logout() {
      localStorage.removeItem('flowboard_token');
    }
  },

  // Project Management Services
  projects: {
    async list() {
      return await request('/projects');
    },

    async create(projectData) {
      return await request('/projects', {
        method: 'POST',
        body: JSON.stringify(projectData)
      });
    },

    async addMember(projectId, userId) {
      return await request(`/projects/${projectId}/members`, {
        method: 'POST',
        body: JSON.stringify({ userId })
      });
    }
  },

  // Task Services
  tasks: {
    async list(filters = {}) {
      const queryParams = new URLSearchParams();
      if (filters.projectId) queryParams.append('projectId', filters.projectId);
      if (filters.assigneeId) queryParams.append('assigneeId', filters.assigneeId);
      if (filters.status) queryParams.append('status', filters.status);
      
      const queryString = queryParams.toString();
      return await request(`/tasks${queryString ? `?${queryString}` : ''}`);
    },

    async create(taskData) {
      return await request('/tasks', {
        method: 'POST',
        body: JSON.stringify(taskData)
      });
    },

    async update(taskId, updateData) {
      return await request(`/tasks/${taskId}`, {
        method: 'PATCH',
        body: JSON.stringify(updateData)
      });
    },

    async delete(taskId) {
      return await request(`/tasks/${taskId}`, {
        method: 'DELETE'
      });
    }
  },

  // Check-in Services
  checkins: {
    async list() {
      return await request('/checkins');
    },

    async create(checkInData) {
      return await request('/checkins', {
        method: 'POST',
        body: JSON.stringify(checkInData)
      });
    }
  },

  // Message/Chat Services
  messages: {
    async list() {
      return await request('/messages');
    },

    async create(messageData) {
      return await request('/messages', {
        method: 'POST',
        body: JSON.stringify(messageData)
      });
    }
  }
};
