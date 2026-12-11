import express from 'express';
import rateLimit from 'express-rate-limit';
import jwt from 'jsonwebtoken';
import { body, param, query } from 'express-validator';
import Admin from '../models/Admin.js';
import Reservation, { formatReservation } from '../models/Reservation.js';
import { requireAdminAuth } from '../middleware/auth.js';
import { handleValidationErrors } from '../middleware/errorHandler.js';

const router = express.Router();

const loginRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: 'Too many login attempts from this IP. Please wait 15 minutes before trying again.'
  }
});

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

router.post(
  '/login',
  loginRateLimiter,
  [
    body('email').trim().isEmail().withMessage('Please enter a valid admin email.').normalizeEmail(),
    body('password').isString().notEmpty().withMessage('Password is required.')
  ],
  handleValidationErrors,
  async (req, res, next) => {
    try {
      const jwtSecret = process.env.JWT_SECRET;
      if (!jwtSecret) {
        return res.status(500).json({ message: 'JWT_SECRET is not configured on the server.' });
      }

      const { email, password } = req.body;
      const admin = await Admin.findOne({ email });

      if (!admin) {
        return res.status(401).json({ message: 'Invalid email or password.' });
      }

      const isValid = await admin.verifyPassword(password);
      if (!isValid) {
        return res.status(401).json({ message: 'Invalid email or password.' });
      }

      const token = jwt.sign(
        { sub: admin._id.toString(), email: admin.email, role: admin.role },
        jwtSecret,
        { expiresIn: process.env.JWT_EXPIRES_IN || '12h' }
      );

      return res.json({
        token,
        admin: {
          email: admin.email,
          role: admin.role
        }
      });
    } catch (err) {
      return next(err);
    }
  }
);

router.get('/me', requireAdminAuth, (req, res) => {
  res.json({ admin: req.admin });
});

router.get(
  '/reservations',
  requireAdminAuth,
  [
    query('search').optional().trim().isLength({ max: 80 }),
    query('date')
      .optional({ values: 'falsy' })
      .trim()
      .matches(/^\d{4}-\d{2}-\d{2}$/)
      .withMessage('Date filter must be YYYY-MM-DD.'),
    query('status')
      .optional({ values: 'falsy' })
      .isIn(['all', 'pending', 'confirmed', 'cancelled'])
      .withMessage('Invalid status filter.')
  ],
  handleValidationErrors,
  async (req, res, next) => {
    try {
      const { search = '', date = '', status = 'all' } = req.query;
      const filter = {};

      if (date) {
        filter.date = date;
      }

      if (status && status !== 'all') {
        filter.status = status;
      }

      if (search) {
        const regex = new RegExp(escapeRegExp(search), 'i');
        filter.$or = [
          { name: regex },
          { phone: regex },
          { email: regex },
          { bookingCode: regex }
        ];
      }

      const [reservations, countsAgg] = await Promise.all([
        Reservation.find(filter).sort({ date: 1, time: 1, createdAt: -1 }).lean(),
        Reservation.aggregate([
          { $group: { _id: '$status', count: { $sum: 1 } } }
        ])
      ]);

      const summary = { total: 0, pending: 0, confirmed: 0, cancelled: 0 };
      for (const row of countsAgg) {
        if (row._id in summary) {
          summary[row._id] = row.count;
        }
        summary.total += row.count;
      }

      return res.json({
        summary,
        reservations: reservations.map(formatReservation)
      });
    } catch (err) {
      return next(err);
    }
  }
);

router.patch(
  '/reservations/:id',
  requireAdminAuth,
  [
    param('id').isMongoId().withMessage('Invalid reservation ID.'),
    body('status')
      .isIn(['pending', 'confirmed', 'cancelled'])
      .withMessage('Status must be pending, confirmed, or cancelled.')
  ],
  handleValidationErrors,
  async (req, res, next) => {
    try {
      const { id } = req.params;
      const { status } = req.body;

      const updated = await Reservation.findByIdAndUpdate(
        id,
        { status },
        { new: true, runValidators: true }
      ).lean();

      if (!updated) {
        return res.status(404).json({ message: 'Reservation not found.' });
      }

      return res.json({
        message: `Reservation marked as ${status}.`,
        reservation: formatReservation(updated)
      });
    } catch (err) {
      return next(err);
    }
  }
);

export default router;
