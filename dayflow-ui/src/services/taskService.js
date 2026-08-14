// src/services/taskService.js

const API_BASE_URL = "https://to-do-app-production-4c3a.up.railway.app/api";
const STORAGE_KEY = "todo-list-user";

// ----------------------------------------------------------
// GET JWT TOKEN
// ----------------------------------------------------------
function getToken() {
  try {
    const user = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return user?.token || null;
  } catch {
    return null;
  }
}

// ----------------------------------------------------------
// COMMON API REQUEST
// ----------------------------------------------------------
async function apiRequest(endpoint, options = {}) {
  const token = getToken();

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Something went wrong.");
  }

  return result;
}

// ----------------------------------------------------------
// GET ALL TASKS
// GET /api/tasks
// GET /api/tasks?date=YYYY-MM-DD
// ----------------------------------------------------------
export async function getTasks({ date } = {}) {
  let url = "/tasks";

  if (date) {
    url += `?date=${encodeURIComponent(date)}`;
  }

  const result = await apiRequest(url);

  return result.data || [];
}

// ----------------------------------------------------------
// GET SINGLE TASK
// GET /api/tasks/:id
// ----------------------------------------------------------
export async function getTaskById(id) {
  const result = await apiRequest(`/tasks/${id}`);

  return result.data || null;
}

// ----------------------------------------------------------
// CREATE TASK
// POST /api/tasks
// ----------------------------------------------------------
export async function createTask(task) {
  const result = await apiRequest("/tasks", {
    method: "POST",
    body: JSON.stringify(task),
  });

  return result.data;
}

// ----------------------------------------------------------
// UPDATE TASK
// PUT /api/tasks/:id
// ----------------------------------------------------------
export async function updateTask(id, updates) {
  const result = await apiRequest(`/tasks/${id}`, {
    method: "PUT",
    body: JSON.stringify(updates),
  });

  return result.data;
}

// ----------------------------------------------------------
// DELETE TASK
// DELETE /api/tasks/:id
// ----------------------------------------------------------
export async function deleteTask(id) {
  const result = await apiRequest(`/tasks/${id}`, {
    method: "DELETE",
  });

  return result.data;
}

// ----------------------------------------------------------
// DOWNLOAD TASKS PDF
// GET /api/tasks/pdf
export async function downloadTasksPdf(date) {
  const token = getToken();

  let url = `${API_BASE_URL}/tasks/pdf`;

  if (date) {
    url += `?date=${encodeURIComponent(date)}`;
  }

  console.log("PDF URL:", url);
  console.log("Token exists:", !!token);

  const response = await fetch(url, {
    method: "GET",
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  console.log("PDF status:", response.status);
  console.log("PDF content-type:", response.headers.get("content-type"));

  if (!response.ok) {
    const errorText = await response.text();

    console.error("PDF BACKEND ERROR:", errorText);

    throw new Error(`PDF failed (${response.status}): ${errorText || "Unknown server error"}`);
  }

  const blob = await response.blob();

  const downloadUrl = window.URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = downloadUrl;
  link.download = `todo-tasks-${date || "all"}.pdf`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  window.URL.revokeObjectURL(downloadUrl);
}
