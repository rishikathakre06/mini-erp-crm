import { Request, Response } from "express";
import * as service from "../services/challan.service";

export const create = async (
  req: Request,
  res: Response
) => {
  try {
    const challan =
      await service.createChallan(req.body);

    res.status(201).json(challan);
  } catch (err: any) {
    res.status(400).json({
      message: err.message,
    });
  }
};

export const getAll = async (
  req: Request,
  res: Response
) => {
  const challans =
    await service.getChallans();

  res.json(challans);
};