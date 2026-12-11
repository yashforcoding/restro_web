import mongoose from 'mongoose';

const reservationSchema = new mongoose.Schema(
  {
    bookingCode: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 80
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      maxlength: 20
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 120
    },
    date: {
      type: String,
      required: true,
      match: /^\d{4}-\d{2}-\d{2}$/,
      index: true
    },
    time: {
      type: String,
      required: true,
      trim: true,
      maxlength: 10
    },
    guests: {
      type: Number,
      required: true,
      min: 1,
      max: 12
    },
    requests: {
      type: String,
      default: '',
      trim: true,
      maxlength: 500
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled'],
      default: 'pending',
      index: true
    }
  },
  {
    timestamps: true
  }
);

reservationSchema.index({ date: 1, time: 1 });
reservationSchema.index({ createdAt: -1 });

const Reservation = mongoose.model('Reservation', reservationSchema);

export function formatReservation(doc) {
  return {
    id: doc._id,
    bookingCode: doc.bookingCode,
    name: doc.name,
    phone: doc.phone,
    email: doc.email,
    date: doc.date,
    time: doc.time,
    guests: doc.guests,
    requests: doc.requests,
    status: doc.status,
    createdAt: doc.createdAt
  };
}

export default Reservation;
