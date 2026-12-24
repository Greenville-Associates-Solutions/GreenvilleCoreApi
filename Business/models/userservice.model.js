// Business/models/userservice.model.js — port of analyticsgen4v5/Models/UserService.cs (Enterprise.Models.UserService).
// Which ServiceCatalog entries a user has access to. Status: 0 Disabled, 1 Active, 2 Suspended for payment.
const mongoose = require("mongoose");

const userServiceSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    serviceId: { type: mongoose.Schema.Types.ObjectId, ref: "ServiceCatalog", required: true },
    serviceStart: { type: Date },
    serviceEnd: { type: Date },
    status: { type: Number, default: 1 } // 0 Disabled, 1 Active, 2 Suspended for payment
  },
  { collection: "UserServices" }
);

module.exports = mongoose.models.UserService || mongoose.model("UserService", userServiceSchema);
