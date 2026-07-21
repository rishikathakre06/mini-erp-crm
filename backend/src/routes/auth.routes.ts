import { Router } from "express";
import { login } from "../controllers/auth.controller";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

router.post("/login", login);

router.get(
  "/profile",
  authenticate,
  (req, res) => {
    res.json(req.user);
  }
);

export default router;