import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import { createBRD, deleteBRD, getAllBRDs, getBRDById, updateBRD } from '../controllers/BRDController.js';

const router = express.Router();

router.use(authMiddleware);

router.post('/create', createBRD);
router.get("/all", getAllBRDs);
router.get("/:id" , getBRDById)
router.put("/:id" , updateBRD)
router.delete("/:id" , deleteBRD)
export default router;