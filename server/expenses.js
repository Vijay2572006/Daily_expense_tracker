import express from 'express';
import db from './db.js';
import { authenticateToken } from './auth.js';

const router = express.Router();

// Apply authentication middleware to all expense endpoints
router.use(authenticateToken);

// GET ALL EXPENSES FOR CURRENT USER
router.get('/', async (req, res) => {
  try {
    const expenses = await db.all(
      'SELECT * FROM expenses WHERE user_id = ? ORDER BY date DESC, created_at DESC',
      [req.user.id]
    );
    res.json(expenses);
  } catch (err) {
    console.error('Error fetching expenses:', err);
    res.status(500).json({ error: 'Database error fetching transaction records.' });
  }
});

// ADD NEW TRANSACTION
router.post('/', async (req, res) => {
  const { title, amount, category, date, notes } = req.body;

  if (!title || !amount || !category || !date) {
    return res.status(400).json({ error: 'Title, amount, category, and date are required.' });
  }

  const numAmount = parseFloat(amount);
  if (isNaN(numAmount) || numAmount <= 0) {
    return res.status(400).json({ error: 'Amount must be a positive number.' });
  }

  try {
    const userTier = req.user.tier;
    
    // Server-side enforcement of subscription limit (50/month)
    if (userTier !== 'premium') {
      const targetMonthStr = date.slice(0, 7); // Extract YYYY-MM
      
      const countRow = await db.get(
        `SELECT COUNT(*) as count FROM expenses 
         WHERE user_id = ? AND strftime('%Y-%m', date) = ?`,
        [req.user.id, targetMonthStr]
      );
      
      if (countRow && countRow.count >= 50) {
        return res.status(403).json({
          error: 'Monthly transaction limit reached (50/month) for Free accounts.',
          code: 'LIMIT_EXCEEDED'
        });
      }
    }

    const expenseId = 'exp_' + Math.random().toString(36).substr(2, 9);
    const createdAt = new Date().toISOString();

    await db.run(
      `INSERT INTO expenses (id, user_id, title, amount, category, date, notes, created_at) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [expenseId, req.user.id, title.trim(), numAmount, category, date, (notes || '').trim(), createdAt]
    );

    const newExpense = {
      id: expenseId,
      userId: req.user.id,
      title: title.trim(),
      amount: numAmount,
      category,
      date,
      notes: (notes || '').trim(),
      createdAt
    };

    res.status(201).json(newExpense);
  } catch (err) {
    console.error('Error creating expense:', err);
    res.status(500).json({ error: 'Database error logging expense.' });
  }
});

// DELETE TRANSACTION
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const result = await db.run(
      'DELETE FROM expenses WHERE id = ? AND user_id = ?',
      [id, req.user.id]
    );

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Expense record not found or not owned by you.' });
    }

    res.json({ success: true, message: 'Expense deleted successfully.' });
  } catch (err) {
    console.error('Error deleting expense:', err);
    res.status(500).json({ error: 'Database error removing expense.' });
  }
});

// STREAM/EXPORT CSV FILE
router.get('/export', async (req, res) => {
  try {
    const expenses = await db.all(
      'SELECT date, title, category, amount, notes FROM expenses WHERE user_id = ? ORDER BY date DESC',
      [req.user.id]
    );

    const headers = ['Date', 'Title', 'Category', 'Amount', 'Notes'];
    const rows = expenses.map(e => [
      e.date,
      escapeCSV(e.title),
      escapeCSV(e.category),
      e.amount.toFixed(2),
      escapeCSV(e.notes || '')
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(r => r.join(','))
    ].join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${req.user.username}_expenses_${new Date().toISOString().split('T')[0]}.csv"`
    );
    res.send(csvContent);
  } catch (err) {
    console.error('CSV export error:', err);
    res.status(500).json({ error: 'Database error generating CSV spreadsheet.' });
  }
});

// SEED 49 MOCK TRANSACTIONS
router.post('/seed', async (req, res) => {
  try {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    const currentMonthStr = now.toISOString().slice(0, 7);

    // Clean existing current month transactions first
    await db.run(
      `DELETE FROM expenses WHERE user_id = ? AND strftime('%Y-%m', date) = ?`,
      [req.user.id, currentMonthStr]
    );

    const categories = ['Food', 'Transport', 'Utilities', 'Entertainment', 'Health'];
    const titles = {
      Food: ['Grocery Store', 'Lunch Cafe', 'Dinner Sushi', 'Coffee Break', 'Pizza Delivery'],
      Transport: ['Gas Station', 'Bus Ticket', 'Metro Pass', 'Uber Ride'],
      Utilities: ['Electricity Bill', 'Water Bill', 'Internet Subscription', 'Mobile Plan'],
      Entertainment: ['Cinema Tickets', 'Netflix Subscription', 'Concert ticket', 'Video game'],
      Health: ['Pharmacy', 'Doctor Checkup', 'Gym Membership', 'Vitamins']
    };

    // Insert 49 items
    for (let i = 1; i <= 49; i++) {
      const category = categories[i % categories.length];
      const categoryTitles = titles[category];
      const title = categoryTitles[i % categoryTitles.length] + ` #${i}`;
      const amount = parseFloat((Math.random() * 40 + 5).toFixed(2));
      const dateObj = new Date(currentYear, currentMonth, Math.max(1, i % 28));
      const dateStr = dateObj.toISOString().split('T')[0];
      const expenseId = `seed_${req.user.id}_${i}`;
      const createdAt = new Date().toISOString();

      await db.run(
        `INSERT INTO expenses (id, user_id, title, amount, category, date, notes, created_at) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [expenseId, req.user.id, title, amount, category, dateStr, `SaaS Seed transaction (${i}/49)`, createdAt]
      );
    }

    res.json({ success: true, message: 'Seeded 49 expenses successfully.' });
  } catch (err) {
    console.error('Seeding database error:', err);
    res.status(500).json({ error: 'Server database error during seed operation.' });
  }
});

function escapeCSV(val) {
  if (val === null || val === undefined) return '';
  let str = val.toString();
  if (str.includes(',') || str.includes('"') || str.includes('\n') || str.includes('\r')) {
    str = str.replace(/"/g, '""');
    return `"${str}"`;
  }
  return str;
}

export default router;
