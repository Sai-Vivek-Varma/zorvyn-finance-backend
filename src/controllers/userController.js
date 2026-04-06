import asyncHandler from "express-async-handler";
import User from "../models/User.js";

/* @desc Get all users
   @route GET /api/users
   @access Private/Admin
*/
export const getAllUsers = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const users = await User.find({})
    .select("-password")
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });

  const total = await User.countDocuments();

  res.json({
    users,
    page,
    pages: Math.ceil(total / limit),
    total,
  });
});

/* @desc Get user by ID
   @route GET /api/users/:id
   @access Private/Admin
*/
export const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  } else {
    res.json(user);
  }
});

/* @desc Update user role/status
   @route PUT /api/users/:id
   @access Private/Admin
*/
export const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  } else {
    user.role = req.body.role || user.role;
    if (req.body.isActive !== undefined) {
      user.isActive = req.body.isActive;

      const updatedUser = await user.save();

      res.json(updatedUser);
    }
  }
});

/* @desc Delete user
   @route DELETE /api/users/:id
   @access Private/Admin
*/
export const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  } else {
    user.isActive = false; // Soft delete (Deactivation)
    await user.save();
    res.json({ message: "User deactivated successfully" });
  }
});
