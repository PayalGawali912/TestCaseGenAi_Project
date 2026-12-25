import express from 'express';
import { createRequirement , getAllRequirements , getRequirementById  , updateRequirement , deleteRequirement} from '../controllers/RequirementController.js';
import authMiddleware from '../middleware/authMiddleware.js';
const router = express.Router();
router.use(authMiddleware)
// POST: Create a new requirement
router.post('/create', createRequirement);


// GET: Fetch all requirements
router.get('/all', getAllRequirements);

// GET: Fetch a single requirement using ID
router.get('/:id', getRequirementById);

// PUT: Update requirement using ID
router.put('/:id', updateRequirement);

// DELETE: Delete requirement using ID
router.delete('/:id', deleteRequirement);
export default router;