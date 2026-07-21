import { Router } from "express";
import * as controller from "../controllers/product.controller";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/role.middleware";
import { body } from "express-validator";
import { validate } from "../middlewares/validation.middleware";

const router = Router();

router.use(authenticate);

router.post(
  "/",

  authorize("ADMIN", "WAREHOUSE"),

  body("name").notEmpty(),

  body("sku").notEmpty(),

  body("category").notEmpty(),

  body("unitPrice").isFloat({ gt: 0 }),

  body("currentStock").isInt({ min: 0 }),

  body("minimumStock").isInt({ min: 0 }),

  body("warehouse").notEmpty(),

  validate,

  controller.create
);
router.get(
  "/",
  authorize("ADMIN", "WAREHOUSE", "SALES"),
  controller.getAll
);
router.get(
  "/:id",
  authorize("ADMIN", "WAREHOUSE", "SALES"),
  controller.getOne
);
router.put(
  "/:id",
  authorize("ADMIN", "WAREHOUSE"),
  controller.update
);
router.delete(
  "/:id",
  authorize("ADMIN"),
  controller.remove
);

export default router;