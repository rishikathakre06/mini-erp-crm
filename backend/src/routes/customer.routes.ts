import { Router } from "express";
import * as controller from "../controllers/customer.controller";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/role.middleware";
import { body } from "express-validator";
import { validate } from "../middlewares/validation.middleware";
const router = Router();

router.use(authenticate);

router.post(
  "/",

  authorize("ADMIN", "SALES"),

  body("customerName").notEmpty(),

  body("mobile").isLength({ min: 10, max: 10 }),

  body("businessName").notEmpty(),

  validate,

  controller.create
);

router.get(
  "/",
  authorize("ADMIN", "SALES"),
  controller.getAll
);

router.get(
  "/:id",
  authorize("ADMIN", "SALES"),
  controller.getOne
);

router.put(
  "/:id",
  authorize("ADMIN", "SALES"),
  controller.update
);

router.delete(
  "/:id",
  authorize("ADMIN"),
  controller.remove
);

export default router;