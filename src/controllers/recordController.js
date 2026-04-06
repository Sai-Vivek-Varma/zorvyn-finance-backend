import asyncHandler from "express-async-handler";
import Record from "../models/Record.js";

/* @desc Get all records (with pagination, filter, search)
   @route GET /api/records
   @access Private (Analyst, Admin)
*/
export const getAllRecords = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  // Filtering
  const query = { isDeleted: false };
  if (req.query.type) {
    query.type = req.query.type;
  }
  if (req.query.category) {
    query.category = req.query.category;
  }

  // Searching
  if (req.query.search) {
    query.$or = [
      { category: { $regex: req.query.search, $options: "i" } },
      { notes: { $regex: req.query.search, $options: "i" } },
    ];
  }

  const records = await Record.find(query)
    .populate("userId", "name email")
    .limit(limit)
    .skip(skip)
    .sort({ date: -1 });

  const total = await Record.countDocuments();

  res.json({
    records,
    page,
    pages: Math.ceil(total / limit),
    total,
  });
});

/* @desc Get single record by Id
   @route GET /api/records/:id
   @access Private (Analyst, Admin)
*/
export const getRecordById = asyncHandler(async (req, res) => {
  const record = await Record.findOne({ _id: req.params.id, isDeleted: false });

  if (!record) {
    res.status(404);
    throw new Error("Record not found");
  } else {
    res.json(record);
  }
});

/* @desc Create new record
   @route POST /api/records
   @access Private/Admin
*/ /* @desc Create new record
   @route POST /api/records
   @access Private/Admin
*/
export const createRecord = asyncHandler(async (req, res) => {
  const { amount, type, category, date, notes } = req.body;

  const record = await Record.create({
    userId: req.user._id,
    amount,
    type,
    category,
    date: date ? new Date(date) : new Date(),
    notes,
  });

  res.status(201).json(record);
});

/* @desc Update record
   @route PUT /api/records/:id
   @access Private/Admin
*/
export const updateRecord = asyncHandler(async (req, res) => {
  const record = await Record.findOne({ _id: req.params.id, isDeleted: false });

  if (!record) {
    res.status(404);
    throw new Error("Record not found");
  } else {
    record.amount = req.body.amount || record.amount;
    record.type = req.body.type || record.type;
    record.category = req.body.category || record.category;
    record.date = req.body.date ? new Date(req.body.date) : record.date;
    record.notes = req.body.notes !== undefined ? req.body.notes : record.notes;

    const updatedRecord = await record.save();
    res.json(updatedRecord);
  }
});

/* @desc Delete record
   @route DELETE /api/records/:id
   @access Private/Admin
*/
export const deleteRecord = asyncHandler(async (req, res) => {
  const record = await Record.findOne({ _id: req.params.id, isDeleted: false });

  if (!record) {
    res.status(404);
    throw new Error("Record not found");
  } else {
    record.isDeleted = true;
    await record.save();
    res.json({ message: "Record deleted" });
  }
});
