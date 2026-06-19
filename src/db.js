// SaaS Expenses Database Client Refactor (interacting with Express REST API)

const API_BASE = '/api/expenses';

export async function getUserExpenses() {
  const res = await fetch(API_BASE);
  if (!res.ok) {
    throw new Error('Failed to load transaction data');
  }
  return await res.json();
}

export async function addExpense({ title, amount, category, date, notes }) {
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, amount, category, date, notes })
  });

  const data = await res.json();
  if (!res.ok) {
    const err = new Error(data.error || 'Failed to record expense');
    if (data.code === 'LIMIT_EXCEEDED') err.code = 'LIMIT_EXCEEDED';
    throw err;
  }

  return data;
}

export async function deleteExpense(expenseId) {
  const res = await fetch(`${API_BASE}/${expenseId}`, {
    method: 'DELETE'
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Failed to delete expense');
  }

  return data;
}

// Triggers direct browser download from the server CSV stream
export function exportExpensesToCSV() {
  window.location.href = `${API_BASE}/export`;
}

// Seeds 49 mock items in the server DB for testing limits
export async function seedTestExpenses() {
  const res = await fetch(`${API_BASE}/seed`, {
    method: 'POST'
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Failed to seed test transactions');
  }

  return data;
}

// In-memory helper to check monthly limit on pre-fetched client-side expense lists
export function checkMonthlyLimit(user, expenses, dateStr) {
  if (!user) {
    return { allowed: false, count: 0, limit: 50 };
  }

  if (user.tier === 'premium') {
    return { allowed: true, count: 0, limit: Infinity };
  }

  // Filter local expenses by target month/year
  const targetDate = new Date(dateStr);
  const targetYear = targetDate.getFullYear();
  const targetMonth = targetDate.getMonth();

  const monthlyExpenses = expenses.filter(e => {
    const eDate = new Date(e.date);
    return eDate.getFullYear() === targetYear && eDate.getMonth() === targetMonth;
  });

  const count = monthlyExpenses.length;
  return {
    allowed: count < 50,
    count,
    limit: 50
  };
}
