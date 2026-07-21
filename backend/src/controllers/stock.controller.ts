import { Request, Response } from "express";
import * as service from "../services/stock.service";

export const create = async (
  req: Request,
  res: Response
) => {
  try {
    const movement = await service.addStockMovement(req.body);

    res.status(201).json(movement);
  } catch (err) {
    res.status(500).json({
      message: "Stock Movement Failed",
    });
  }
};

export const getAll = async (
  req: Request,
  res: Response
) => {
  const movements = await service.getStockMovements();

  res.json(movements);
};