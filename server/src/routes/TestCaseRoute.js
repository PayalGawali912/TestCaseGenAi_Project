
import express from 'express';

import { createTestCase, getAllTestCases, getTestCaseById, updateTestCase, deleteTestCase } from '../controllers/TestCaseController.js';
import authMiddleware from '../middleware/authMiddleware.js';
const router = express.Router();
router.use(authMiddleware)

// POST: Create a new test case
router.post('/create', createTestCase);

// GET: Fetch all test cases
router.get('/all', getAllTestCases);

// GET: Fetch a single test case using ID
router.get('/:id', getTestCaseById);

// PUT: Update test case using ID
router.put('/:id', updateTestCase);

// DELETE: Delete test case using ID
router.delete('/:id', deleteTestCase);

export default router;
