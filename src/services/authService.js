const API_URL = process.env.REACT_APP_API_URL || "http://localhost:8080";

export async function login(username, password) {
  const headers = new Headers();
  headers.set('Authorization', 'Basic ' + btoa(`${username}:${password}`));

  const response = await fetch(`${API_URL}/api/auth/user`, {
    method: 'GET',
    headers: headers,
  });

  if (!response.ok) {
    throw new Error('Invalid username or password');
  }

  return response.json(); // { username, role }
}
