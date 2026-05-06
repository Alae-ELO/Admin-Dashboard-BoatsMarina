import express from "express";
const router = express.Router();
import {
  getAllBoats,
  getBoatById,
  createBoat,
  updateBoat,
  deleteBoat,
  deleteBoats
} from "../controllers/boat.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import {validator} from "../validator/validator.js";
import { createBoatSchema, updateBoatSchema, getBoatSchema } from "../validator/schemas/boat.schema.js";


//public
router.get("/", getAllBoats);
router.get("/:id", getBoatById);
//protected
router.post("/",authMiddleware,validator(createBoatSchema), createBoat);
router.put("/:id",authMiddleware,validator(updateBoatSchema), updateBoat);
router.delete("/:id",authMiddleware,validator(getBoatSchema), deleteBoat);



export default router;