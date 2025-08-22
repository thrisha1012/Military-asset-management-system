
import express from "express";
import {
  createEquipment,
  getEquipment,
  deleteEquipment,
  updateEquipment,
} from "../controllers/equipmentController.js";

const router = express.Router();

// GET all equipment
router.get("/", getEquipment);

// POST add new equipment
router.post("/", createEquipment);

// DELETE equipment by id
router.delete("/:id", deleteEquipment);

// PUT update equipment by id
router.put("/:id", updateEquipment);

export default router;

