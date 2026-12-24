// Business/models/arcustomer.model.js — port of analyticsgen4v5/Models/ArCustomer.cs (Enterprise.Models.ArCustomer).
const mongoose = require("mongoose");

const arCustomerSchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true, trim: true },
    addressLine1: { type: String, trim: true },
    city: { type: String, trim: true },
    state: { type: String, trim: true },
    postalCode: { type: String, trim: true },
    isActive: { type: Boolean, default: true },
    companyId: { type: String, trim: true },
    companyName: { type: String, trim: true }
  },
  { collection: "ArCustomers" }
);

module.exports = mongoose.models.ArCustomer || mongoose.model("ArCustomer", arCustomerSchema);
