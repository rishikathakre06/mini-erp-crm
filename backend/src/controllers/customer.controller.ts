import { Request, Response } from "express";
import * as service from "../services/customer.service";

export const create = async (
  req: Request,
  res: Response
) => {
  try {
    const customer = await service.createCustomer(req.body);

    res.status(201).json(customer);
  } catch (err) {
    res.status(500).json({
      message: "Customer creation failed",
    });
  }
};

export const getAll = async (
  req: Request,
  res: Response
) => {

  const page = Number(req.query.page) || 1;

  const limit = Number(req.query.limit) || 10;

  const customers = await service.getCustomers(
    req.query.search as string,
    page,
    limit
  );

  res.json(customers);

};

export const getOne = async (
  req: Request,
  res: Response
) => {
  const customer = await service.getCustomer(
    String(req.params.id)
  );

  res.json(customer);
};

export const update = async (
  req: Request,
  res: Response
) => {
  const customer = await service.updateCustomer(
    String(req.params.id),
    req.body
  );

  res.json(customer);
};

export const remove = async (
  req: Request,
  res: Response
) => {
  await service.deleteCustomer(
  String(req.params.id)
);

  res.json({
    message: "Customer Deleted",
  });
};