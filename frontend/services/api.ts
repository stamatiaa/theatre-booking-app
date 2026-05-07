const API_URL = "http://localhost:5001";

export async function loginUser(email: string, password: string) {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Login failed");
  }

  return data;
}

export async function getTheatres() {
  const response = await fetch(`${API_URL}/theatres`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error("Failed to load theatres");
  }

  return data;
}