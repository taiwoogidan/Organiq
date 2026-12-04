import express from "express";
import {
  refresh,
  signin,
  signup,
} from "../controllers/organizationAuth.controller.js";

const router = express.Router();
router.post("/signup", signup);
router.post("/signin", signin);
router.post("/refresh", refresh);

export default router;
