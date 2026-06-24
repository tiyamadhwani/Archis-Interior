const API_BASE = process.env.REACT_APP_API_BASE || "/.netlify/functions";

class APIError extends Error {
  constructor(message, field = null) {
    super(message);
    this.field = field;
  }
}

async function submitContact(formData) {
  const res = await fetch(`${API_BASE}/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new APIError(data.error || "Failed to submit form", data.field);
  }

  return data;
}

async function submitProject(formData) {
  const res = await fetch(`${API_BASE}/project`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new APIError(data.error || "Failed to submit form", data.field);
  }

  return data;
}

module.exports = { submitContact, submitProject };
