const mongoose = require('mongoose');

const LocationSchema = new mongoose.Schema({
  lat: { type: Number, required: true },
  lng: { type: Number, required: true },
  timestamp: { type: Date, default: Date.now }
}, { _id: false });

const DeliverySchema = new mongoose.Schema({
  orderId: { type: String, required: true },
  status: { type: String, enum: ['PENDING', 'IN_TRANSIT', 'DELIVERED', 'FAILED'], default: 'PENDING' },
  locationHistory: [LocationSchema],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Delivery', DeliverySchema);
