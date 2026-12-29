import { Router } from "express";
import bikeController from "../controllers/coworkingController.js";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js"
import coworkingController from "../controllers/coworkingController.js";


const router = Router();

router.get("/api/spaces" , bikeController.getBike)
router.get("/api/spaces/:id", coworkingController.getOneCoworking)
router.patch("/api/spaces/:id", auth.authUser,admin.checkAdmin,bikeController.UpdateBike)
router.delete("/api/spaces/:id", auth.authUser,admin.checkAdmin,bikeController.DeleteBike)
router.post("/api/spaces" ,auth.authUser, admin.checkAdmin ,coworkingController.CreateCoworking)

export default router;