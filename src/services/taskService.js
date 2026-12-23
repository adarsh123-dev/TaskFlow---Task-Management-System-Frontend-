
const BASE_URL = 'https://taskflow-task-management-system-e3zv.onrender.com/api/tasks';

const getToken = () => sessionStorage.getItem('token');

const handleResponse = async (response) => {
  const text = await response.text();

  let data = {};

  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = {};
  }

  if (!response.ok) {
    throw new Error(
      data.message || data.error || 'Something went wrong'
    );
  }

  return data;
};

const authHeaders = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${getToken()}`,
});

// Get all tasks with optional search and status filters
export const getAllTasks = async (filters = {}) => {
  const params = new URLSearchParams();

  if (filters.keyword?.trim()) {
    params.append('keyword', filters.keyword.trim());
  }

  if (filters.status) {
    params.append('status', filters.status);
  }

  const queryString = params.toString();

  const url = queryString
    ? `${BASE_URL}?${queryString}`
    : BASE_URL;

  const response = await fetch(url, {
    method: 'GET',
    headers: authHeaders(),
  });

  return handleResponse(response);
};

export const getTaskById = async (id) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'GET',
    headers: authHeaders(),
  });

  return handleResponse(response);
};

export const createTask = async (taskData) => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(taskData),
  });

  return handleResponse(response);
};

export const updateTask = async (id, taskData) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(taskData),
  });

  return handleResponse(response);
};

export const deleteTask = async (id) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });

  return handleResponse(response);
};
