import express from "express";
import {
  refresh,
  signin,
  signout,
  signup,
} from "../controllers/organizationAuth.controller.js";

const router = express.Router();
router.post("/signup", signup);
router.post("/signin", signin);
router.post("/refresh", refresh);
router.post("/signout", signout);

export default router;
