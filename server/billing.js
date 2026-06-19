import express from 'express';
import db from './db.js';
import { authenticateToken } from './auth.js';

const router = express.Router();

// 1. INITIATE CHECKOUT SESSION
router.post('/checkout', authenticateToken, (req, res) => {
  // Return URL pointing to the simulated Stripe Checkout portal
  const checkoutUrl = `/api/billing/checkout-session?userId=${req.user.id}`;
  res.json({ checkoutUrl });
});

// 2. SIMULATED STRIPE CHECKOUT PORTAL (HTML Page Response)
router.get('/checkout-session', async (req, res) => {
  const { userId } = req.query;

  if (!userId) {
    return res.status(400).send('Invalid Checkout Session: Missing userId parameter.');
  }

  try {
    const user = await db.get('SELECT username FROM users WHERE id = ?', [userId]);
    if (!user) {
      return res.status(404).send('Invalid Checkout Session: User not found.');
    }

    // Return a beautiful payment screen styled like a premium dark Stripe page
    res.send(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Simulated Stripe Checkout</title>
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
        <style>
          body {
            font-family: 'Outfit', sans-serif;
            background: #090c13;
            color: #ffffff;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            margin: 0;
            background-image: 
              radial-gradient(at 0% 0%, rgba(99, 102, 241, 0.15) 0px, transparent 50%),
              radial-gradient(at 100% 100%, rgba(168, 85, 247, 0.12) 0px, transparent 50%);
          }
          .checkout-container {
            width: 100%;
            max-width: 460px;
            background: rgba(18, 24, 41, 0.65);
            backdrop-filter: blur(16px);
            border: 1px solid rgba(255, 255, 255, 0.08);
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
            border-radius: 18px;
            padding: 40px;
            box-sizing: border-box;
          }
          .stripe-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 1px solid rgba(255, 255, 255, 0.06);
            padding-bottom: 24px;
            margin-bottom: 28px;
          }
          .stripe-logo {
            font-weight: 800;
            font-size: 20px;
            background: linear-gradient(135deg, #a855f7, #6366f1);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            letter-spacing: -0.5px;
          }
          .back-btn {
            font-size: 13px;
            color: #94a3b8;
            text-decoration: none;
            transition: color 0.2s;
          }
          .back-btn:hover {
            color: #ffffff;
          }
          .product-details {
            margin-bottom: 32px;
          }
          .product-title {
            font-size: 24px;
            font-weight: 700;
            margin-bottom: 8px;
          }
          .product-price {
            font-size: 32px;
            font-weight: 700;
            color: #6366f1;
            margin-bottom: 6px;
          }
          .product-price span {
            font-size: 14px;
            color: #94a3b8;
            font-weight: 400;
          }
          .product-desc {
            font-size: 14px;
            color: #94a3b8;
            line-height: 1.6;
          }
          .form-group {
            margin-bottom: 20px;
          }
          .form-label {
            display: block;
            font-size: 12px;
            font-weight: 600;
            color: #94a3b8;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 8px;
          }
          .form-control {
            width: 100%;
            padding: 12px 16px;
            background: rgba(0, 0, 0, 0.25);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 10px;
            color: #ffffff;
            font-family: inherit;
            font-size: 15px;
            box-sizing: border-box;
            transition: border-color 0.2s, box-shadow 0.2s;
          }
          .form-control:focus {
            outline: none;
            border-color: #6366f1;
            box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
          }
          .card-inputs-row {
            display: flex;
            gap: 16px;
          }
          .btn-pay {
            width: 100%;
            padding: 14px;
            background: linear-gradient(135deg, #a855f7, #6366f1);
            color: #ffffff;
            font-size: 16px;
            font-weight: 600;
            border: none;
            border-radius: 10px;
            cursor: pointer;
            box-shadow: 0 4px 16px rgba(99, 102, 241, 0.2);
            transition: all 0.3s;
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 8px;
          }
          .btn-pay:hover {
            transform: translateY(-1px);
            box-shadow: 0 6px 20px rgba(99, 102, 241, 0.35);
            filter: brightness(1.1);
          }
          .secure-badge {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 6px;
            font-size: 12px;
            color: #64748b;
            margin-top: 24px;
          }
          .secure-badge svg {
            width: 14px;
            height: 14px;
          }
        </style>
      </head>
      <body>
        <div class="checkout-container">
          <div class="stripe-header">
            <span class="stripe-logo">Xpense SaaS</span>
            <a href="/" class="back-btn">← Back</a>
          </div>

          <div class="product-details">
            <div class="product-title">Xpense Premium Plan</div>
            <div class="product-price">$9.99 <span>/ month</span></div>
            <p class="product-desc">Subscribing grants instant access to unlimited monthly expense entries, reports page exports, and visual metrics dashboards.</p>
          </div>

          <form id="payment-form">
            <input type="hidden" id="userId" value="${userId}">
            
            <div class="form-group">
              <label class="form-label">Email Address</label>
              <input type="email" class="form-control" value="${user.username.toLowerCase()}@xpense-saas.com" required readonly>
            </div>

            <div class="form-group">
              <label class="form-label">Card Information</label>
              <input type="text" class="form-control" placeholder="4242 4242 4242 4242" value="4242 4242 4242 4242" required style="margin-bottom: 12px;">
              <div class="card-inputs-row">
                <input type="text" class="form-control" placeholder="MM / YY" value="12/28" required>
                <input type="text" class="form-control" placeholder="CVC" value="242" required>
              </div>
            </div>

            <button type="submit" class="btn-pay" id="pay-button">
              Subscribe Now
            </button>
          </form>

          <div class="secure-badge">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
            Simulated secure Stripe checkout session
          </div>
        </div>

        <script>
          document.getElementById('payment-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const payButton = document.getElementById('pay-button');
            payButton.innerText = 'Processing...';
            payButton.disabled = true;

            const userId = document.getElementById('userId').value;

            try {
              const res = await fetch('/api/billing/confirm', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId })
              });
              const data = await res.json();
              if (data.success) {
                payButton.innerText = 'Success!';
                setTimeout(() => {
                  window.location.href = '/?upgrade=success';
                }, 1000);
              } else {
                alert('Payment error. Please try again.');
                payButton.innerText = 'Subscribe Now';
                payButton.disabled = false;
              }
            } catch (err) {
              alert('Network error. Checkout failed.');
              payButton.innerText = 'Subscribe Now';
              payButton.disabled = false;
            }
          });
        </script>
      </body>
      </html>
    `);
  } catch (err) {
    res.status(500).send('Internal database error during checkout initialization.');
  }
});

// 3. WEBHOOK OR CALLBACK TO CONFIRM PAYMENT
router.post('/confirm', async (req, res) => {
  const { userId } = req.body;

  if (!userId) {
    return res.status(400).json({ error: 'Missing userId in confirmation payload.' });
  }

  try {
    await db.run('UPDATE users SET tier = ? WHERE id = ?', ['premium', userId]);
    res.json({ success: true, message: 'Tier updated to premium.' });
  } catch (err) {
    console.error('Confirm billing error:', err);
    res.status(500).json({ error: 'Database error updating tier.' });
  }
});

// 4. CANCEL SUBSCRIPTION (Return to free tier)
router.post('/cancel', authenticateToken, async (req, res) => {
  try {
    await db.run('UPDATE users SET tier = ? WHERE id = ?', ['free', req.user.id]);
    res.json({ success: true, message: 'Subscription cancelled successfully.' });
  } catch (err) {
    console.error('Cancel subscription error:', err);
    res.status(500).json({ error: 'Database error downgrading tier.' });
  }
});

export default router;
