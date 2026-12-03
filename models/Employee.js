const mongoose = require("mongoose");

const EmployeeSchema = new mongoose.Schema(
  {
    firstname: { type: String, trim: true },
    lastname: { type: String, trim: true },
    email: { type: String, trim: true },
    phone: { type: String, trim: true },
    employeeid: { type: String, trim: true },
    role: { type: String, trim: true },
    status: { type: String, trim: true, default: "active" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Employee", EmployeeSchema);
