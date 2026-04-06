import express from "express";
import {
  getSummary,
  getCategoryTotals,
  getMonthlyTrends,
} from "../controllers/dashboardController.js";
import { protect, authorize } from "../middlewares/auth.js";

const router = express.Router();

router.use(protect);
router.use(authorize("Viewer", "Analyst", "Admin"));

/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: Finance dashboard
 */

/**
 * @swagger
 * /api/dashboard/summary:
 *   get:
 *     summary: Get overall totals and net balance
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/summary", getSummary);

/**
 * @swagger
 * /api/dashboard/category-totals:
 *   get:
 *     summary: Get amount summarized by categories
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/category-totals", getCategoryTotals);

/**
 * @swagger
 * /api/dashboard/monthly-trends:
 *   get:
 *     summary: Get monthly income vs expenses data
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/monthly-trends", getMonthlyTrends);

export default router;
