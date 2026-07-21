import prisma from "../config/prisma";

export const createProduct = async (data: any) => {
  return prisma.product.create({
    data,
  });
};

export const getProducts = async (
  search?: string,
  page: number = 1,
  limit: number = 10
) => {
  return prisma.product.findMany({
    where: search
      ? {
          OR: [
            {
              name: {
                contains: search,
                mode: "insensitive",
              },
            },
            {
              sku: {
                contains: search,
                mode: "insensitive",
              },
            },
            {
              category: {
                contains: search,
                mode: "insensitive",
              },
            },
          ],
        }
      : {},

    skip: (page - 1) * limit,
    take: limit,

    orderBy: {
      createdAt: "desc",
    },
  });
};

export const getProduct = async (id: string) => {
  return prisma.product.findUnique({
    where: {
      id,
    },
  });
};

export const updateProduct = async (
  id: string,
  data: any
) => {
  return prisma.product.update({
    where: {
      id,
    },
    data,
  });
};

export const deleteProduct = async (
  id: string
) => {
  return prisma.product.delete({
    where: {
      id,
    },
  });
};