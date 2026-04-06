import asyncHandler from "express-async-handler";
import Record from "../models/Record.js";

/* @desc Get Dashboard Summary (Net balance, Total Income, Total Expenditure)
   @route GET /api/dashboard/summary
   @access Private (Viewer, Analyst, Admin)
*/
export const getSummary = asyncHandler(async (req, res) => {
  const result = await Record.aggregate([
    { $match: { isDeleted: false } },
    {
      $group: {
        _id: "$type", // grouping either by income or expense
        total: { $sum: "$amount" },
      },
    },
  ]);

  let totalIncome = 0;
  let totalExpense = 0;

  result.forEach((item) => {
    if (item._id === "income") totalIncome = item.total;
    if (item._id === "expense") totalExpense = item.total;
  });

  res.json({
    totalIncome,
    totalExpense,
    netBalance: totalIncome - totalExpense,
  });
});

/* @desc Get records totals based on categories
   @route GET /api/dashboard/category-totals
   @access Private (Viewer, Analyst, Admin)
*/
export const getCategoryTotals = asyncHandler(async (req, res) => {
  const result = await Record.aggregate([
    { $match: { isDeleted: false } },
    {
      $group: {
        _id: { category: "$category", type: "$type" },
        total: { $sum: "$amount" },
      },
    },
    { $sort: { total: -1 } },
  ]);

  const categories = result.map((item) => ({
    category: item._id.category,
    type: item._id.type,
    total: item.total,
  }));

  res.json(categories);
});

/* @desc Get records totals based on categories
   @route GET /api/dashboard/category-totals
   @access Private (Viewer, Analyst, Admin)
*/
export const getMonthlyTrends = asyncHandler(async (req, res) => {
  const result = await Record.aggregate([
    { $match: { isDeleted: false } },
    {
      $group: {
        _id: {
          year: { $year: "$date" },
          month: { $month: "$date" },
          type: "$type",
        },
        total: { $sum: "$amount" },
      },
    },
    { $sort: { "_id.year": 1, "_id.month": 1 } },
  ]);

  res.json(
    result.map((item) => ({
      year: item._id.year,
      month: item._id.month,
      type: item._id.type,
      total: item.total,
    })),
  );
});
