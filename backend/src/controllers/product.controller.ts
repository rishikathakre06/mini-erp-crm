import { Request, Response } from "express";
import * as service from "../services/product.service";

export const create = async (
  req: Request,
  res: Response
) => {
  try {
    const product = await service.createProduct(req.body);

    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({
      message: "Product creation failed",
    });
  }
};

export const getAll = async (
  req: Request,
  res: Response
) => {

  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  const products = await service.getProducts(
    req.query.search as string,
    page,
    limit
  );

  res.json(products);
};

export const getOne = async (
  req: Request,
  res: Response
) => {
  const product = await service.getProduct(
    String(req.params.id)
  );

  res.json(product);
};

export const update = async (
  req: Request,
  res: Response
) => {
  const product = await service.updateProduct(
    String(req.params.id),
    req.body
  );

  res.json(product);
};

export const remove = async (
  req: Request,
  res: Response
) => {
  await service.deleteProduct(
    String(req.params.id)
  );

  res.json({
    message: "Product Deleted",
  });
};