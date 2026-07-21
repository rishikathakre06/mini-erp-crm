import prisma from "../config/prisma";

export const addStockMovement = async (data: any) => {
  return prisma.stockMovement.create({
    data,
  });
};

export const getStockMovements = async () => {
  return prisma.stockMovement.findMany({
    include: {
      product: true,
      createdBy: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};