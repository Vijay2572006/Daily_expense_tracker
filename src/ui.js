// UI Views and Templates for the Expense Tracker

// Inline SVG Icon repository for premium look & feel
export const ICONS = {
  wallet: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>`,
  plus: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" /></svg>`,
  chart: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>`,
  logout: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>`,
  trash: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>`,
  star: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>`,
  download: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>`,
  home: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>`,
  food: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" /></svg>`,
  check: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>`
};

const CATEGORY_COLORS = {
  Food: '#ef4444',
  Transport: '#3b82f6',
  Utilities: '#10b981',
  Entertainment: '#8b5cf6',
  Health: '#f59e0b',
  Others: '#64748b'
};

// Render login or register view
export function renderAuth(isLogin) {
  return `
    <div class="auth-wrapper">
      <div class="auth-container glass">
        <div class="auth-header">
          <div class="auth-logo">
            ${ICONS.wallet}
          </div>
          <h1 class="auth-title">Xpense Tracker</h1>
          <p class="auth-subtitle">${isLogin ? 'Welcome back! Please login.' : 'Create a free account to start tracking.'}</p>
        </div>
        
        <form id="auth-form" autocomplete="off">
          <div class="form-group">
            <label class="form-label" for="username">Username</label>
            <input type="text" id="username" class="form-control" placeholder="Enter username" required autofocus>
          </div>
          <div class="form-group">
            <label class="form-label" for="password">Password</label>
            <input type="password" id="password" class="form-control" placeholder="••••••••" required>
          </div>
          
          <button type="submit" class="btn btn-primary" style="margin-top: 10px;">
            ${isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>
        
        <div class="auth-toggle">
          ${isLogin ? `Don't have an account? <span id="toggle-auth-link" class="auth-toggle-link">Register</span>` : `Already have an account? <span id="toggle-auth-link" class="auth-toggle-link">Login</span>`}
        </div>
      </div>
    </div>
  `;
}

// Shell wrapper for the dashboard views
export function renderShell(user, activeView, contentHTML, limitInfo) {
  const isPremium = user.tier === 'premium';
  
  // Calculate limit percentage
  let limitText = 'Premium (Unlimited)';
  let limitPercentage = 100;
  let limitClass = 'tier-premium';
  
  if (!isPremium) {
    const count = limitInfo.count;
    limitText = `Free Account (${count}/50 used)`;
    limitPercentage = Math.min(100, (count / 50) * 100);
    limitClass = 'tier-free';
  }

  const avatarChar = user.username.charAt(0).toUpperCase();

  return `
    <div class="app-container">
      <!-- Sidebar -->
      <aside class="app-sidebar">
        <div class="sidebar-logo">
          <div class="sidebar-logo-icon">${ICONS.wallet}</div>
          <span class="sidebar-logo-text">Xpense</span>
        </div>
        
        <nav style="flex: 1;">
          <ul class="sidebar-menu">
            <li>
              <button class="sidebar-item-btn ${activeView === 'dashboard' ? 'active' : ''}" data-view="dashboard">
                ${ICONS.home} Dashboard
              </button>
            </li>
            <li>
              <button class="sidebar-item-btn ${activeView === 'add-expense' ? 'active' : ''}" data-view="add-expense">
                ${ICONS.plus} Add Expense
              </button>
            </li>
            <li>
              <button class="sidebar-item-btn ${activeView === 'reports' ? 'active' : ''}" data-view="reports">
                ${ICONS.chart} Reports
              </button>
            </li>
          </ul>
        </nav>
        
        <div class="sidebar-profile">
          <div class="profile-info">
            <div class="profile-avatar">${avatarChar}</div>
            <div class="profile-meta">
              <div class="profile-name" title="${user.username}">${user.username}</div>
              <span class="profile-tier ${isPremium ? 'tier-premium' : 'tier-free'}">
                ${user.tier}
              </span>
            </div>
          </div>
          
          <button id="logout-btn" class="btn btn-secondary" style="padding: 8px 12px; font-size: 13px;">
            ${ICONS.logout} Logout
          </button>
        </div>
      </aside>
      
      <!-- Main Content -->
      <main class="app-content">
        <header class="app-header">
          <div>
            <h1 class="header-title">${getPageTitle(activeView)}</h1>
          </div>
          
          <div class="header-actions">
            <!-- Usage Limit Visualizer -->
            <div class="usage-tracker glass" style="display: flex; flex-direction: column; align-items: flex-start; gap: 4px; padding: 10px 16px;">
              <div style="display: flex; justify-content: space-between; width: 100%; font-size: 12px;">
                <span style="color: var(--text-secondary); font-weight: 600;">Monthly Budget Limit</span>
                <span style="font-weight: 700; color: ${isPremium ? 'var(--secondary)' : (limitInfo.count >= 40 ? 'var(--danger)' : 'var(--text-main)')}">${isPremium ? 'Unlimited' : `${limitInfo.count}/50`}</span>
              </div>
              <div style="width: 150px; height: 6px; background: rgba(255,255,255,0.05); border-radius: 3px; overflow: hidden;">
                <div style="width: ${limitPercentage}%; height: 100%; background: ${isPremium ? 'linear-gradient(95deg, var(--primary), var(--secondary))' : (limitInfo.count >= 40 ? 'var(--danger)' : 'var(--primary)')}; border-radius: 3px;"></div>
              </div>
            </div>

            ${!isPremium ? `
              <button id="header-upgrade-btn" class="btn btn-primary" style="padding: 10px 16px; font-size: 13px; width: auto; background: linear-gradient(135deg, var(--secondary), var(--primary));">
                ${ICONS.star} Upgrade
              </button>
            ` : ''}
          </div>
        </header>
        
        <div class="animate-fade-in">
          ${contentHTML}
        </div>
      </main>
    </div>
  `;
}

function getPageTitle(view) {
  switch (view) {
    case 'dashboard': return 'Dashboard';
    case 'add-expense': return 'New Transaction';
    case 'reports': return 'Analytics';
    default: return 'Xpense';
  }
}

// Render dashboard content
export function renderDashboard(user, stats, recentExpenses, categorySpends) {
  const isPremium = user.tier === 'premium';
  
  let expensesHTML = '';
  if (recentExpenses.length === 0) {
    expensesHTML = `
      <div class="empty-state">
        ${ICONS.wallet}
        <p>No transactions registered for this month yet.</p>
        <button class="btn btn-primary" data-navigate="add-expense" style="width: auto; margin-top: 10px;">
          ${ICONS.plus} Add First Expense
        </button>
      </div>
    `;
  } else {
    expensesHTML = `
      <div class="expense-list">
        ${recentExpenses.slice(0, 5).map(e => `
          <div class="expense-item">
            <div class="expense-item-info">
              <div class="category-badge" style="background: ${CATEGORY_COLORS[e.category] || '#6366f1'}22; border: 1px solid ${CATEGORY_COLORS[e.category] || '#6366f1'}55;">
                <span style="color: ${CATEGORY_COLORS[e.category] || '#6366f1'}; display: flex; align-items: center; justify-content: center;">
                  ${getCategoryIcon(e.category)}
                </span>
              </div>
              <div class="expense-item-meta">
                <span class="expense-item-title">${escapeHTML(e.title)}</span>
                <span class="expense-item-sub">${e.category} • ${formatDateStr(e.date)}</span>
              </div>
            </div>
            <div class="expense-item-right">
              <span class="expense-item-amount">$${e.amount.toFixed(2)}</span>
              <button class="expense-delete-btn" data-id="${e.id}" title="Delete expense">
                ${ICONS.trash}
              </button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // Create breakdown sidebar HTML
  let breakdownHTML = '';
  if (categorySpends.length === 0) {
    breakdownHTML = `
      <div class="empty-state" style="padding: 24px;">
        <p>Add expenses to view category breakdown.</p>
      </div>
    `;
  } else {
    const maxVal = Math.max(...categorySpends.map(c => c.value));
    breakdownHTML = `
      <div style="display: flex; flex-direction: column; gap: 16px;">
        ${categorySpends.map(c => {
          const percentage = ((c.value / stats.totalSpent) * 100).toFixed(0);
          const barWidth = ((c.value / maxVal) * 100).toFixed(0);
          const color = CATEGORY_COLORS[c.category] || '#6366f1';
          return `
            <div style="display: flex; flex-direction: column; gap: 6px;">
              <div style="display: flex; justify-content: space-between; font-size: 13px;">
                <span style="font-weight: 500; display: flex; align-items: center; gap: 6px;">
                  <span style="width: 8px; height: 8px; border-radius: 50%; background: ${color}; display: inline-block;"></span>
                  ${c.category}
                </span>
                <span style="color: var(--text-secondary);">$${c.value.toFixed(2)} (${percentage}%)</span>
              </div>
              <div style="height: 6px; background: rgba(255, 255, 255, 0.03); border-radius: 3px; overflow: hidden; border: 1px solid rgba(255,255,255,0.02);">
                <div style="width: ${barWidth}%; height: 100%; background: ${color}; border-radius: 3px;"></div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  return `
    ${!isPremium ? `
      <div class="premium-banner glass">
        <div class="premium-banner-info">
          <h3 class="premium-banner-title">Unlock Unlimited Expenses & Advanced Reports</h3>
          <p class="premium-banner-desc">Free tier is limited to 50 expenses/month. Upgrade to Premium for unlimited logging, CSV export capability, and interactive visual charts.</p>
        </div>
        <div style="display: flex; flex-direction: column; gap: 8px; flex-shrink: 0; min-width: 170px;">
          <button id="dashboard-upgrade-btn" class="btn btn-primary" style="font-size: 14px; width: 100%;">
            ${ICONS.star} Upgrade Now
          </button>
          <button id="quick-seed-btn" class="btn btn-secondary" style="font-size: 12px; width: 100%; padding: 8px 12px;">
            Seed 49 Expenses
          </button>
        </div>
      </div>
    ` : `
      <div class="premium-banner glass" style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(99, 102, 241, 0.1)); border-color: rgba(16, 185, 129, 0.2);">
        <div class="premium-banner-info">
          <h3 class="premium-banner-title" style="color: #6ee7b7;">Premium Membership Activated</h3>
          <p class="premium-banner-desc">You have unlimited monthly transactions, analytical report generation, and data exports. Thank you for supporting Xpense!</p>
        </div>
        <div style="display: flex; gap: 8px;">
          <button id="quick-seed-btn" class="btn btn-secondary" style="font-size: 13px; font-weight: 500; padding: 10px 16px; background: rgba(99, 102, 241, 0.15); border-color: rgba(99,102,241,0.25);" title="Seed 49 expenses to check system limits">
            Seed Test Data
          </button>
        </div>
      </div>
    `}

    <!-- Stats row -->
    <div class="stats-grid">
      <div class="stat-card glass glass-hover">
        <div class="stat-icon" style="background: rgba(99, 102, 241, 0.15); border: 1px solid rgba(99, 102, 241, 0.3);">
          <span style="color: var(--primary);">${ICONS.wallet}</span>
        </div>
        <div class="stat-info">
          <span class="stat-label">Total Monthly Spend</span>
          <span class="stat-value">$${stats.totalSpent.toFixed(2)}</span>
        </div>
      </div>
      
      <div class="stat-card glass glass-hover">
        <div class="stat-icon" style="background: rgba(168, 85, 247, 0.15); border: 1px solid rgba(168, 85, 247, 0.3);">
          <span style="color: var(--secondary);">${ICONS.chart}</span>
        </div>
        <div class="stat-info">
          <span class="stat-label">Transaction Volume</span>
          <span class="stat-value">${stats.txCount}</span>
        </div>
      </div>
      
      <div class="stat-card glass glass-hover">
        <div class="stat-icon" style="background: rgba(20, 184, 166, 0.15); border: 1px solid rgba(20, 184, 166, 0.3);">
          <span style="color: #14b8a6; display: flex; align-items: center; justify-content: center;">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" style="width: 24px; height: 24px;"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </span>
        </div>
        <div class="stat-info">
          <span class="stat-label">Avg. Expense Size</span>
          <span class="stat-value">$${stats.avgSpend.toFixed(2)}</span>
        </div>
      </div>
    </div>

    <!-- Main Layout -->
    <div class="dashboard-layout">
      <!-- Recent Expenses -->
      <section class="section-card glass">
        <div class="section-header">
          <h2 class="section-title">${ICONS.wallet} Recent Transactions</h2>
          ${recentExpenses.length > 5 ? `<button class="btn btn-secondary" data-navigate="reports" style="width: auto; padding: 6px 12px; font-size: 13px;">View All</button>` : ''}
        </div>
        ${expensesHTML}
      </section>

      <!-- Category Breakdown -->
      <section class="section-card glass">
        <div class="section-header">
          <h2 class="section-title">${ICONS.chart} Category Allocations</h2>
        </div>
        ${breakdownHTML}
      </section>
    </div>
  `;
}

// Render form to add expense
export function renderAddExpense(limitInfo, errorMsg = '') {
  const count = limitInfo.count;
  const isNearLimit = count >= 45 && count < 50;
  const isOverLimit = count >= 50;
  
  const today = new Date().toISOString().split('T')[0];

  return `
    <div style="max-width: 600px; margin: 0 auto;">
      <!-- Alert banner if limit is reaching -->
      ${isOverLimit ? `
        <div class="glass" style="border-left: 4px solid var(--danger); padding: 16px 20px; border-radius: 12px; margin-bottom: 24px; background: rgba(244, 63, 94, 0.05);">
          <div style="font-weight: 600; color: var(--danger); font-size: 15px; margin-bottom: 4px;">Limit Reached!</div>
          <p style="color: var(--text-secondary); font-size: 13px;">You have added 50 expenses this month. Upgrade to Premium to log unlimited transactions.</p>
        </div>
      ` : (isNearLimit ? `
        <div class="glass" style="border-left: 4px solid var(--warning); padding: 16px 20px; border-radius: 12px; margin-bottom: 24px; background: rgba(245, 158, 11, 0.05);">
          <div style="font-weight: 600; color: var(--warning); font-size: 15px; margin-bottom: 4px;">Warning: Approaching Limit</div>
          <p style="color: var(--text-secondary); font-size: 13px;">You have used ${count} of your 50 free expenses. Consider upgrading to Premium to avoid interruptions.</p>
        </div>
      ` : '')}

      ${errorMsg ? `
        <div class="glass" style="border-left: 4px solid var(--danger); padding: 16px 20px; border-radius: 12px; margin-bottom: 24px; background: rgba(244, 63, 94, 0.05);">
          <p style="color: var(--danger); font-size: 13px;">${errorMsg}</p>
        </div>
      ` : ''}

      <div class="section-card glass">
        <form id="expense-form">
          <div class="form-group">
            <label class="form-label" for="exp-title">Transaction Details</label>
            <input type="text" id="exp-title" class="form-control" placeholder="Grocery shopping, Internet Bill, Cafe..." required ${isOverLimit ? 'disabled' : ''}>
          </div>
          
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="exp-amount">Amount (USD)</label>
              <input type="number" id="exp-amount" class="form-control" placeholder="0.00" step="0.01" min="0.01" required ${isOverLimit ? 'disabled' : ''}>
            </div>
            
            <div class="form-group">
              <label class="form-label" for="exp-category">Category</label>
              <select id="exp-category" class="form-control form-select" required ${isOverLimit ? 'disabled' : ''}>
                <option value="" disabled selected>Select category</option>
                <option value="Food">Food</option>
                <option value="Transport">Transport</option>
                <option value="Utilities">Utilities</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Health">Health</option>
                <option value="Others">Others</option>
              </select>
            </div>
          </div>
          
          <div class="form-group">
            <label class="form-label" for="exp-date">Date</label>
            <input type="date" id="exp-date" class="form-control" value="${today}" required ${isOverLimit ? 'disabled' : ''}>
          </div>
          
          <div class="form-group">
            <label class="form-label" for="exp-notes">Notes (Optional)</label>
            <textarea id="exp-notes" class="form-control" rows="3" placeholder="Add additional details..." ${isOverLimit ? 'disabled' : ''}></textarea>
          </div>
          
          <button type="submit" class="btn btn-primary" style="margin-top: 12px;" ${isOverLimit ? 'disabled' : ''}>
            ${ICONS.plus} Add Expense
          </button>
        </form>
      </div>
    </div>
  `;
}

// Render monthly reports view
export function renderReports(user, totalExpenses, categorySpends, currentMonthStr, availableMonths) {
  const isPremium = user.tier === 'premium';
  
  // Format currentMonthStr (e.g. "2026-06" to visual representation "June 2026")
  let displayMonthName = 'Current Month';
  if (currentMonthStr) {
    const [year, month] = currentMonthStr.split('-');
    const dateObj = new Date(year, parseInt(month) - 1, 1);
    displayMonthName = dateObj.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  }

  // Generate selector options
  let selectHTML = '';
  if (availableMonths.length > 0) {
    selectHTML = availableMonths.map(m => {
      const [yr, mn] = m.split('-');
      const d = new Date(yr, parseInt(mn) - 1, 1);
      const name = d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
      return `<option value="${m}" ${m === currentMonthStr ? 'selected' : ''}>${name}</option>`;
    }).join('');
  } else {
    // default to current month
    const cur = new Date().toISOString().slice(0, 7);
    selectHTML = `<option value="${cur}" selected>${new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</option>`;
  }

  // Calculate sum total
  const totalSpent = categorySpends.reduce((acc, curr) => acc + curr.value, 0);

  // Filter out zero categories
  const hasData = totalSpent > 0;

  let reportSidebarHTML = '';
  if (!hasData) {
    reportSidebarHTML = `
      <div class="empty-state">
        ${ICONS.wallet}
        <p>No transactions found for this period.</p>
      </div>
    `;
  } else {
    reportSidebarHTML = `
      <div class="category-report-list">
        ${categorySpends.map(c => {
          const pct = ((c.value / totalSpent) * 100).toFixed(1);
          const color = CATEGORY_COLORS[c.category] || '#6366f1';
          return `
            <div class="category-report-item">
              <div style="display: flex; align-items: center; gap: 12px;">
                <div style="width: 32px; height: 32px; border-radius: 8px; background: ${color}20; display: flex; align-items: center; justify-content: center; border: 1px solid ${color}40;">
                  <span style="color: ${color}; display: flex; align-items: center;">${getCategoryIcon(c.category)}</span>
                </div>
                <div>
                  <div style="font-weight: 500; font-size: 14px;">${c.category}</div>
                  <div style="font-size: 11px; color: var(--text-secondary);">${pct}% of budget</div>
                </div>
              </div>
              <div style="text-align: right;">
                <div style="font-weight: 600; font-size: 15px;">$${c.value.toFixed(2)}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  return `
    <div style="display: flex; flex-direction: column; gap: 28px;">
      <!-- Controls Panel -->
      <div class="glass" style="padding: 16px 24px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
        <div class="report-controls">
          <label class="form-label" style="margin-bottom: 0; text-transform: none; letter-spacing: 0; font-size: 14px; font-weight: 600;" for="month-select">Reporting Period:</label>
          <select id="month-select" class="form-control form-select" style="width: auto; padding: 8px 36px 8px 16px; background-position: right 12px center;">
            ${selectHTML}
          </select>
        </div>
        
        <div style="display: flex; gap: 12px;">
          <button id="export-csv-btn" class="btn btn-secondary" style="width: auto; padding: 10px 16px; font-size: 14px;">
            ${ICONS.download} Export CSV
          </button>
        </div>
      </div>

      <!-- Main Layout -->
      <div class="reports-layout">
        <!-- Summary metrics and list -->
        <div class="reports-sidebar">
          <div class="glass" style="padding: 24px; display: flex; flex-direction: column; gap: 16px;">
            <div style="font-size: 14px; color: var(--text-secondary);">Total Spend - ${displayMonthName}</div>
            <div style="font-size: 36px; font-weight: 700; color: var(--primary); letter-spacing: -1px;">$${totalSpent.toFixed(2)}</div>
            <div style="font-size: 12px; color: var(--text-muted);">Calculated from ${totalExpenses.length} transaction entries</div>
          </div>
          
          <div class="glass" style="padding: 24px; display: flex; flex-direction: column; gap: 16px;">
            <div style="font-weight: 600; font-size: 15px; letter-spacing: 0.5px;">Category Share</div>
            ${reportSidebarHTML}
          </div>
        </div>
        
        <!-- Visual Charts -->
        <div class="glass" style="padding: 28px; display: flex; flex-direction: column; gap: 24px;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <h2 class="section-title">${ICONS.chart} Visual Breakdown</h2>
            ${hasData ? `
              <div style="display: flex; gap: 4px; background: rgba(0,0,0,0.2); border-radius: 8px; padding: 2px; border: 1px solid var(--border-color);">
                <button class="btn btn-secondary active-chart-type" id="toggle-pie" style="padding: 6px 12px; font-size: 12px; width: auto; border: none; border-radius: 6px; background: var(--bg-glass); box-shadow: none;">Categories</button>
                <button class="btn btn-secondary" id="toggle-trend" style="padding: 6px 12px; font-size: 12px; width: auto; border: none; border-radius: 6px; background: transparent; box-shadow: none;">Daily Trend</button>
              </div>
            ` : ''}
          </div>

          ${hasData ? `
            <div class="chart-container" id="chart-view-pie">
              <canvas id="category-chart"></canvas>
            </div>
            <div class="chart-container" id="chart-view-trend" style="display: none;">
              <canvas id="trend-chart"></canvas>
            </div>
          ` : `
            <div class="empty-state" style="height: 280px; display: flex; flex-direction: column; justify-content: center;">
              ${ICONS.chart}
              <p>Add data for ${displayMonthName} to generate visual analytics.</p>
            </div>
          `}
        </div>
      </div>
    </div>
  `;
}

// Modal dialog markup
export function renderUpgradeModal() {
  return `
    <div id="upgrade-modal" class="modal-overlay">
      <div class="modal-container glass">
        <div class="modal-header">
          <div class="modal-icon" style="background: linear-gradient(135deg, var(--secondary), var(--primary)); box-shadow: 0 0 15px var(--secondary-glow); fill: white;">
            <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; color: white;">
              ${ICONS.star}
            </div>
          </div>
          <h2 class="modal-title">Upgrade to Premium</h2>
          <p class="modal-desc">Log expenses without arbitrary caps and access professional accounting exports.</p>
        </div>
        
        <div style="display: flex; flex-direction: column; gap: 14px; padding: 8px 0;">
          <div style="display: flex; align-items: center; gap: 12px;">
            <div style="color: var(--success); width: 20px; height: 20px;">${ICONS.check}</div>
            <span style="font-size: 14px; font-weight: 500;">Unlimited monthly transaction entries (bypass the 50 limit)</span>
          </div>
          <div style="display: flex; align-items: center; gap: 12px;">
            <div style="color: var(--success); width: 20px; height: 20px;">${ICONS.check}</div>
            <span style="font-size: 14px; font-weight: 500;">Interactive dashboard and breakdown charts</span>
          </div>
          <div style="display: flex; align-items: center; gap: 12px;">
            <div style="color: var(--success); width: 20px; height: 20px;">${ICONS.check}</div>
            <span style="font-size: 14px; font-weight: 500;">Instant spreadsheet exports (CSV format)</span>
          </div>
        </div>
        
        <div class="modal-footer">
          <button id="close-modal-btn" class="btn btn-secondary" style="flex: 1;">Cancel</button>
          <button id="confirm-upgrade-btn" class="btn btn-primary" style="flex: 1.2; background: linear-gradient(135deg, var(--secondary), var(--primary));">
            Upgrade - $0 (Simulated)
          </button>
        </div>
      </div>
    </div>
  `;
}

// Toast notification container
export function renderToastContainer() {
  return `<div id="toast-container" class="toast-container"></div>`;
}

// Private helpers for category handling
function getCategoryIcon(category) {
  switch (category) {
    case 'Food':
      return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="width: 20px; height: 20px;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707-.707" /></svg>`;
    case 'Transport':
      return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="width: 20px; height: 20px;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>`;
    case 'Utilities':
      return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="width: 20px; height: 20px;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>`;
    case 'Entertainment':
      return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="width: 20px; height: 20px;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" /></svg>`;
    case 'Health':
      return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="width: 20px; height: 20px;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>`;
    default:
      return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="width: 20px; height: 20px;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>`;
  }
}

function formatDateStr(dateStr) {
  const dateObj = new Date(dateStr);
  if (isNaN(dateObj.getTime())) return dateStr;
  return dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function escapeHTML(str) {
  if (typeof str !== 'string') return str;
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}
