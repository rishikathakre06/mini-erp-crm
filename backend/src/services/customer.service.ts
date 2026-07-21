import prisma from "../config/prisma";
import { Customer } from "@prisma/client";

export const createCustomer = async (data: any) => {
  return prisma.customer.create({
    data,
  });
};

export const getCustomers = async (
  search?: string,
  page: number = 1,
  limit: number = 10
) => {

  return prisma.customer.findMany({

    where: search
      ? {
          OR: [
            {
              customerName: {
                contains: search,
                mode: "insensitive",
              },
            },
            {
              businessName: {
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
export const getCustomer = async (id: string) => {
  return prisma.customer.findUnique({
    where: {
      id,
    },
  });
};

export const updateCustomer = async (
  id: string,
  data: any
) => {
  return prisma.customer.update({
    where: {
      id,
    },
    data,
  });
};

export const deleteCustomer = async (id: string) => {
  return prisma.customer.delete({
    where: {
      id,
    },
  });
};