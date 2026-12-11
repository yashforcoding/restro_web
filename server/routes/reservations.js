import crypto from 'crypto';
import express from 'express';
import { body } from 'express-validator';
import Reservation, { formatReservation } from '../models/Reservation.js';
import { handleValidationErrors } from '../middleware/errorHandler.js';

const router = express.Router();

const VALID_TIME_SLOTS = ['12:30', '13:30', '18:30', '19:30', '20:30', '21:30', '22:15'];

function generateBookingCode() {
  const suffix = crypto.randomBytes(3).toString('hex').slice(0, 5).toUpperCase();
  return `KLS-${suffix}`;
}

const createReservationValidators = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 80 })
    .withMessage('Please enter a guest name (2–80 characters).'),
  body('phone')
    .trim()
    .customSanitizer((val) => String(val).replace(/[\s\-()]/g, ''))
    .matches(/^\+?\d{8,15}$/)
    .withMessage('Please enter a valid 8–15 digit phone number.'),
  body('email')
    .trim()
    .isEmail()
    .withMessage('Please enter a valid email address.')
    .normalizeEmail(),
  body('date')
    .trim()
    .matches(/^\d{4}-\d{2}-\d{2}$/)
    .withMessage('Please select a valid reservation date.')
    .custom((value) => {
      const today = new Date().toISOString().split('T')[0];
      if (value < today) {
        throw new Error('Reservation date cannot be in the past.');
      }
      return true;
    }),
  body('time')
    .trim()
    .isIn(VALID_TIME_SLOTS)
    .withMessage('Please select a valid seating time.'),
  body('guests')
    .isInt({ min: 1, max: 12 })
    .withMessage('Party size must be between 1 and 12 guests.')
    .toInt(),
  body('requests')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 500 })
    .withMessage('Special requests cannot exceed 500 characters.')
];

router.post('/', createReservationValidators, handleValidationErrors, async (req, res, next) => {
  try {
    const { name, phone, email, date, time, guests, requests = '' } = req.body;

    let bookingCode = generateBookingCode();
    // Guard against rare random code collision
    for (let attempt = 0; attempt < 3; attempt += 1) {
      // eslint-disable-next-line no-await-in-loop
      const exists = await Reservation.exists({ bookingCode });
      if (!exists) break;
      bookingCode = generateBookingCode();
    }

    const reservation = await Reservation.create({
      bookingCode,
      name,
      phone,
      email,
      date,
      time,
      guests,
      requests,
      status: 'pending'
    });

    return res.status(201).json({
      message: 'Reservation request received and saved.',
      reservation: formatReservation(reservation)
    });
  } catch (err) {
    return next(err);
  }
});

export default router;
