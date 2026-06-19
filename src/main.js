import './style.css';
import * as auth from './auth';
import * as db from './db';
import * as ui from './ui';
import Chart from 'chart.js/auto';

// App State
const state = {
  currentUser: null,
  activeView: 'dashboard', // 'dashboard', 'add-expense', 'reports'
  authView: 'login', // 'login' or 'register'
  currentMonth: new Date().toISOString().slice(0, 7), // YYYY-MM format
  charts: {
    category: null,
    trend: null
  }
};

// Global App Initialization
async function init() {
  // Create UI overlay shells if they don't exist
  if (!document.getElementById('toast-container')) {
    document.body.insertAdjacentHTML('beforeend', ui.renderToastContainer());
  }
  
  if (!document.getElementById('upgrade-modal')) {
    document.body.insertAdjacentHTML('beforeend', ui.renderUpgradeModal());
  }

  // Load user session from SaaS API
  state.currentUser = await auth.getCurrentUser();
  if (state.currentUser) {
    state.activeView = 'dashboard';
  } else {
    state.activeView = 'auth';
  }

  // Check for successful payment callback query parameter
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('upgrade') === 'success') {
    showToast('Subscription activated! Thank you for upgrading.', 'success');
    // Clear URL parameters for clean UI
    window.history.replaceState({}, document.title, window.location.pathname);
  }

  // Initial Render
  await render();

  // Bind Event Listeners
  setupEventListeners();
}

// Render orchestrator
async function render() {
  const appEl = document.getElementById('app');
  
  if (!state.currentUser) {
    // Render Auth screen
    appEl.innerHTML = ui.renderAuth(state.authView === 'login');
    return;
  }

  // Fetch expenses from SaaS API
  let expenses = [];
  try {
    expenses = await db.getUserExpenses();
  } catch (err) {
    showToast(err.message, 'danger');
  }

  // Check limits relative to user and loaded expenses
  const todayStr = new Date().toISOString().split('T')[0];
  const limitInfo = db.checkMonthlyLimit(state.currentUser, expenses, todayStr);

  // Render App shell containing active inner view
  let innerHTML = '';
  const currentMonthExpenses = filterExpensesByMonth(expenses, new Date().toISOString().slice(0, 7));
  const dashboardStats = calculateStats(currentMonthExpenses);
  const dashboardCategorySpends = calculateCategorySpends(currentMonthExpenses);

  if (state.activeView === 'dashboard') {
    innerHTML = ui.renderDashboard(state.currentUser, dashboardStats, currentMonthExpenses, dashboardCategorySpends);
  } else if (state.activeView === 'add-expense') {
    innerHTML = ui.renderAddExpense(limitInfo);
  } else if (state.activeView === 'reports') {
    const reportExpenses = filterExpensesByMonth(expenses, state.currentMonth);
    const reportCategorySpends = calculateCategorySpends(reportExpenses);
    const availableMonths = getAvailableMonths(expenses);
    
    innerHTML = ui.renderReports(
      state.currentUser, 
      reportExpenses, 
      reportCategorySpends, 
      state.currentMonth, 
      availableMonths
    );
  }

  appEl.innerHTML = ui.renderShell(state.currentUser, state.activeView, innerHTML, limitInfo);

  // If reports page was loaded, initialize chart instances
  if (state.activeView === 'reports') {
    const reportExpenses = filterExpensesByMonth(expenses, state.currentMonth);
    const reportCategorySpends = calculateCategorySpends(reportExpenses);
    if (reportCategorySpends.length > 0) {
      setTimeout(() => {
        initReportsCharts(reportCategorySpends, reportExpenses);
      }, 50);
    }
  }
}

// Setup global event delegation
function setupEventListeners() {
  // Auth transitions & navigation clicks
  document.addEventListener('click', async e => {
    // Switch between Login and Register form
    if (e.target.id === 'toggle-auth-link') {
      state.authView = state.authView === 'login' ? 'register' : 'login';
      await render();
      return;
    }

    // Sidebar navigation
    const navBtn = e.target.closest('.sidebar-item-btn');
    if (navBtn) {
      const view = navBtn.getAttribute('data-view');
      await navigateTo(view);
      return;
    }

    // Inline dashboard navigation shortcuts
    const navLink = e.target.closest('[data-navigate]');
    if (navLink) {
      const view = navLink.getAttribute('data-navigate');
      await navigateTo(view);
      return;
    }

    // Logout
    if (e.target.id === 'logout-btn' || e.target.closest('#logout-btn')) {
      await auth.logout();
      state.currentUser = null;
      state.activeView = 'auth';
      showToast('Logged out successfully', 'success');
      await render();
      return;
    }

    // Modal Triggers
    if (e.target.id === 'dashboard-upgrade-btn' || e.target.id === 'header-upgrade-btn') {
      toggleUpgradeModal(true);
      return;
    }

    if (e.target.id === 'close-modal-btn' || e.target.id === 'upgrade-modal') {
      toggleUpgradeModal(false);
      return;
    }

    // Redirect to Simulated Stripe Checkout Portal
    if (e.target.id === 'confirm-upgrade-btn') {
      try {
        const checkoutUrl = await auth.initiateCheckout();
        toggleUpgradeModal(false);
        showToast('Redirecting to secure payment checkout...', 'success');
        setTimeout(() => {
          window.location.href = checkoutUrl;
        }, 800);
      } catch (err) {
        showToast(err.message, 'danger');
      }
      return;
    }

    // Seed test data for testing limits
    if (e.target.id === 'quick-seed-btn') {
      try {
        await db.seedTestExpenses();
        showToast('Seeded 49 transactions in database!', 'success');
        await render();
      } catch (err) {
        showToast(err.message, 'danger');
      }
      return;
    }

    // Expense Deletion
    const deleteBtn = e.target.closest('.expense-delete-btn');
    if (deleteBtn) {
      const expId = deleteBtn.getAttribute('data-id');
      if (confirm('Are you sure you want to delete this expense?')) {
        try {
          await db.deleteExpense(expId);
          showToast('Expense transaction removed', 'success');
          await render();
        } catch (err) {
          showToast(err.message, 'danger');
        }
      }
      return;
    }

    // Export CSV (Direct location download stream)
    if (e.target.id === 'export-csv-btn') {
      try {
        db.exportExpensesToCSV();
        showToast('Export stream requested', 'success');
      } catch (err) {
        showToast(err.message, 'danger');
      }
      return;
    }

    // Toggle Chart visualizer tabs in reports
    if (e.target.id === 'toggle-pie') {
      document.getElementById('chart-view-pie').style.display = 'block';
      document.getElementById('chart-view-trend').style.display = 'none';
      document.getElementById('toggle-pie').classList.add('active-chart-type');
      document.getElementById('toggle-pie').style.background = 'var(--bg-glass)';
      document.getElementById('toggle-trend').classList.remove('active-chart-type');
      document.getElementById('toggle-trend').style.background = 'transparent';
      return;
    }

    if (e.target.id === 'toggle-trend') {
      document.getElementById('chart-view-pie').style.display = 'none';
      document.getElementById('chart-view-trend').style.display = 'block';
      document.getElementById('toggle-trend').classList.add('active-chart-type');
      document.getElementById('toggle-trend').style.background = 'var(--bg-glass)';
      document.getElementById('toggle-pie').classList.remove('active-chart-type');
      document.getElementById('toggle-pie').style.background = 'transparent';
      return;
    }
  });

  // Form submit handles
  document.addEventListener('submit', async e => {
    e.preventDefault();

    // Authentication Form Submit
    if (e.target.id === 'auth-form') {
      const usernameVal = document.getElementById('username').value;
      const passwordVal = document.getElementById('password').value;

      try {
        if (state.authView === 'login') {
          state.currentUser = await auth.login(usernameVal, passwordVal);
          showToast(`Welcome back, ${state.currentUser.username}!`, 'success');
        } else {
          state.currentUser = await auth.register(usernameVal, passwordVal);
          showToast(`Account created! Welcome, ${state.currentUser.username}!`, 'success');
        }
        state.activeView = 'dashboard';
        await render();
      } catch (err) {
        showToast(err.message, 'danger');
      }
      return;
    }

    // Add Expense Form Submit
    if (e.target.id === 'expense-form') {
      const title = document.getElementById('exp-title').value;
      const amount = document.getElementById('exp-amount').value;
      const category = document.getElementById('exp-category').value;
      const date = document.getElementById('exp-date').value;
      const notes = document.getElementById('exp-notes').value;

      try {
        await db.addExpense({ title, amount, category, date, notes });
        showToast('Expense transaction logged!', 'success');
        state.activeView = 'dashboard';
        await render();
      } catch (err) {
        if (err.code === 'LIMIT_EXCEEDED') {
          showToast('Limit reached: Free users are capped at 50 transactions/month.', 'danger');
          toggleUpgradeModal(true);
        } else {
          showToast(err.message, 'danger');
        }
      }
    }
  });

  // Input select changed
  document.addEventListener('change', async e => {
    if (e.target.id === 'month-select') {
      state.currentMonth = e.target.value;
      await render();
    }
  });
}

async function navigateTo(view) {
  state.activeView = view;
  await render();
}

function toggleUpgradeModal(visible) {
  const modal = document.getElementById('upgrade-modal');
  if (modal) {
    if (visible) {
      modal.classList.add('active');
    } else {
      modal.classList.remove('active');
    }
  }
}

// Visual Toast System helper
export function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const id = 'toast_' + Math.random().toString(36).substr(2, 9);
  const toastHTML = `
    <div id="${id}" class="toast toast-${type}">
      <span style="font-weight: 500;">${message}</span>
    </div>
  `;
  container.insertAdjacentHTML('beforeend', toastHTML);

  // Auto remove toast
  setTimeout(() => {
    const toast = document.getElementById(id);
    if (toast) {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.4s ease';
      setTimeout(() => toast.remove(), 400);
    }
  }, 4000);
}

// Stats Calculation Helpers
function filterExpensesByMonth(expenses, monthStr) {
  return expenses.filter(e => e.date.slice(0, 7) === monthStr);
}

function calculateStats(expenses) {
  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
  const txCount = expenses.length;
  const avgSpend = txCount > 0 ? totalSpent / txCount : 0;
  return { totalSpent, txCount, avgSpend };
}

function calculateCategorySpends(expenses) {
  const categories = ['Food', 'Transport', 'Utilities', 'Entertainment', 'Health', 'Others'];
  const spends = {};
  
  categories.forEach(cat => spends[cat] = 0);
  expenses.forEach(e => {
    const cat = categories.includes(e.category) ? e.category : 'Others';
    spends[cat] += e.amount;
  });

  return Object.keys(spends)
    .map(key => ({ category: key, value: spends[key] }))
    .filter(item => item.value > 0)
    .sort((a, b) => b.value - a.value);
}

function getAvailableMonths(expenses) {
  const months = new Set();
  
  // Always ensure current month is in list
  months.add(new Date().toISOString().slice(0, 7));
  
  expenses.forEach(e => {
    if (e.date) {
      months.add(e.date.slice(0, 7));
    }
  });

  return Array.from(months).sort((a, b) => b.localeCompare(a));
}

// Chart.js Visual Rendering
function initReportsCharts(categorySpends, monthlyExpenses) {
  // 1. Destroy old chart instances to avoid canvas reuse issues
  if (state.charts.category) {
    state.charts.category.destroy();
    state.charts.category = null;
  }
  if (state.charts.trend) {
    state.charts.trend.destroy();
    state.charts.trend = null;
  }

  // Common dark mode typography options
  const chartTextOptions = {
    color: '#94a3b8',
    font: {
      family: "'Outfit', sans-serif",
      size: 12
    }
  };

  const CATEGORY_COLORS = {
    Food: '#ef4444',
    Transport: '#3b82f6',
    Utilities: '#10b981',
    Entertainment: '#8b5cf6',
    Health: '#f59e0b',
    Others: '#64748b'
  };

  // 2. Category Pie (Doughnut) Chart
  const pieCtx = document.getElementById('category-chart');
  if (pieCtx) {
    const labels = categorySpends.map(c => c.category);
    const data = categorySpends.map(c => c.value);
    const bgColors = categorySpends.map(c => CATEGORY_COLORS[c.category] || '#6366f1');

    state.charts.category = new Chart(pieCtx, {
      type: 'doughnut',
      data: {
        labels: labels,
        datasets: [{
          data: data,
          backgroundColor: bgColors,
          borderWidth: 1,
          borderColor: 'rgba(255, 255, 255, 0.05)',
          hoverOffset: 12
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: chartTextOptions
          },
          tooltip: {
            backgroundColor: '#0f172a',
            titleFont: { family: "'Outfit', sans-serif" },
            bodyFont: { family: "'Outfit', sans-serif" },
            callbacks: {
              label: function(context) {
                return ` $${context.raw.toFixed(2)}`;
              }
            }
          }
        },
        cutout: '65%'
      }
    });
  }

  // 3. Daily Trend Bar Chart
  const trendCtx = document.getElementById('trend-chart');
  if (trendCtx) {
    // Group monthly expenses by day
    const daySpends = {};
    const [year, month] = state.currentMonth.split('-');
    const daysInMonth = new Date(parseInt(year), parseInt(month), 0).getDate();
    
    // Prefill days
    for (let day = 1; day <= daysInMonth; day++) {
      daySpends[day] = 0;
    }
    
    monthlyExpenses.forEach(e => {
      const day = parseInt(e.date.split('-')[2]);
      if (daySpends[day] !== undefined) {
        daySpends[day] += e.amount;
      }
    });

    const labels = Object.keys(daySpends).map(d => `${d}`);
    const data = Object.values(daySpends);

    state.charts.trend = new Chart(trendCtx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Spent ($)',
          data: data,
          backgroundColor: 'rgba(99, 102, 241, 0.55)',
          hoverBackgroundColor: '#6366f1',
          borderColor: '#6366f1',
          borderWidth: 1,
          borderRadius: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            grid: { color: 'rgba(255, 255, 255, 0.02)' },
            ticks: chartTextOptions
          },
          y: {
            grid: { color: 'rgba(255, 255, 255, 0.02)' },
            ticks: {
              ...chartTextOptions,
              callback: function(value) {
                return '$' + value;
              }
            }
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#0f172a',
            titleFont: { family: "'Outfit', sans-serif" },
            bodyFont: { family: "'Outfit', sans-serif" },
            callbacks: {
              label: function(context) {
                return ` Daily Spent: $${context.raw.toFixed(2)}`;
              }
            }
          }
        }
      }
    });
  }
}

// Kick off on page load
window.addEventListener('DOMContentLoaded', init);
