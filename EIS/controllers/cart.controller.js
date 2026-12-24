// EIS/controllers/cart.controller.js — port of analyticsgen4v5/EISControllers/Cart.controller.cs (CartController).
const Cart = require("../../models/cart");

exports.getAll = async (req, res) => {
  try {
    res.json(await Cart.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Cart.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Cart.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await Cart.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "cartId")) row.cartId = input.cartId;
    if (Object.prototype.hasOwnProperty.call(input, "uid")) row.uid = input.uid;
    if (Object.prototype.hasOwnProperty.call(input, "parkId")) row.parkId = input.parkId;
    if (Object.prototype.hasOwnProperty.call(input, "itemType")) row.itemType = input.itemType;
    if (Object.prototype.hasOwnProperty.call(input, "itemDescription")) row.itemDescription = input.itemDescription;
    if (Object.prototype.hasOwnProperty.call(input, "quantity")) row.quantity = input.quantity;
    if (Object.prototype.hasOwnProperty.call(input, "unitPrice")) row.unitPrice = input.unitPrice;
    if (Object.prototype.hasOwnProperty.call(input, "totalPrice")) row.totalPrice = input.totalPrice;
    if (Object.prototype.hasOwnProperty.call(input, "dateAdded")) row.dateAdded = input.dateAdded;
    if (Object.prototype.hasOwnProperty.call(input, "isCheckedOut")) row.isCheckedOut = input.isCheckedOut;
    if (Object.prototype.hasOwnProperty.call(input, "paymentid")) row.paymentid = input.paymentid;
    if (Object.prototype.hasOwnProperty.call(input, "bookinginfo")) row.bookinginfo = input.bookinginfo;
    if (Object.prototype.hasOwnProperty.call(input, "totalcartitems")) row.totalcartitems = input.totalcartitems;
    if (Object.prototype.hasOwnProperty.call(input, "multipleitems")) row.multipleitems = input.multipleitems;
    if (Object.prototype.hasOwnProperty.call(input, "johnstotals")) row.johnstotals = input.johnstotals;
    if (Object.prototype.hasOwnProperty.call(input, "transactiontotal")) row.transactiontotal = input.transactiontotal;
    if (Object.prototype.hasOwnProperty.call(input, "parkname")) row.parkname = input.parkname;
    if (Object.prototype.hasOwnProperty.call(input, "resStart")) row.resStart = input.resStart;
    if (Object.prototype.hasOwnProperty.call(input, "resEnd")) row.resEnd = input.resEnd;
    if (Object.prototype.hasOwnProperty.call(input, "adults")) row.adults = input.adults;
    if (Object.prototype.hasOwnProperty.call(input, "children")) row.children = input.children;
    if (Object.prototype.hasOwnProperty.call(input, "tentsites")) row.tentsites = input.tentsites;
    if (Object.prototype.hasOwnProperty.call(input, "parkGuid")) row.parkGuid = input.parkGuid;
    if (Object.prototype.hasOwnProperty.call(input, "possource")) row.possource = input.possource;
    if (Object.prototype.hasOwnProperty.call(input, "userid")) row.userid = input.userid;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Cart.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
