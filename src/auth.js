// SaaS Authentication Client Refactor (interacting with Express REST API)

const API_BASE = '/api/auth';

export async function register(username, password) {
  const res = await fetch(`${API_BASE}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Registration failed');
  }

  return data; // returns user object { id, username, tier }
}

export async function login(username, password) {
  const res = await fetch(`${API_BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Login failed');
  }

  return data; // returns user object { id, username, tier }
}

export async function getCurrentUser() {
  try {
    const res = await fetch(`${API_BASE}/me`);
    if (!res.ok) return null;
    const data = await res.json();
    return data.user; // returns user object or null
  } catch (err) {
    console.error('Session loading failed', err);
    return null;
  }
}

export async function logout() {
  try {
    await fetch(`${API_BASE}/logout`, { method: 'POST' });
  } catch (err) {
    console.error('Logout request failed', err);
  }
}

export async function initiateCheckout() {
  const res = await fetch('/api/billing/checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Checkout redirect failed');
  }

  return data.checkoutUrl;
}

export async function cancelSubscription() {
  const res = await fetch('/api/billing/cancel', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Failed to cancel subscription');
  }

  return data; // returns { success, message }
}
