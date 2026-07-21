import prisma from "../config/prisma";

export const createChallan = async (data: any) => {
  const challanNumber =
    "CH-" + Date.now();

  const totalQuantity = data.items.reduce(
    (sum: number, item: any) => sum + item.quantity,
    0
  );

  return prisma.$transaction(async (tx) => {
    // Draft hai to sirf challan save hoga
    if (data.status === "DRAFT") {
      return tx.challan.create({
        data: {
          challanNumber,
          totalQuantity,
          status: data.status,
          customerId: data.customerId,
          createdById: data.createdById,
          items: {
            create: await Promise.all(
              data.items.map(async (item: any) => {
                const product = await tx.product.findUnique({
                  where: { id: item.productId },
                });

                if (!product)
                  throw new Error("Product Not Found");

                return {
                  productId: product.id,
                  productName: product.name,
                  sku: product.sku,
                  unitPrice: product.unitPrice,
                  quantity: item.quantity,
                };
              })
            ),
          },
        },
        include: {
          items: true,
        },
      });
    }

    // Confirmed Challan

    for (const item of data.items) {
      const product = await tx.product.findUnique({
        where: {
          id: item.productId,
        },
      });

      if (!product)
        throw new Error("Product Not Found");

      if (product.currentStock < item.quantity)
        throw new Error(
          `Insufficient Stock for ${product.name}`
        );

      await tx.product.update({
        where: {
          id: product.id,
        },
        data: {
          currentStock:
            product.currentStock - item.quantity,
        },
      });

      await tx.stockMovement.create({
        data: {
          quantity: item.quantity,
          movement: "OUT",
          reason: "Sales Challan",
          productId: product.id,
          createdById: data.createdById,
        },
      });
    }

    return tx.challan.create({
      data: {
        challanNumber,
        totalQuantity,
        status: data.status,
        customerId: data.customerId,
        createdById: data.createdById,

        items: {
          create: await Promise.all(
            data.items.map(async (item: any) => {
              const product =
                await tx.product.findUnique({
                  where: {
                    id: item.productId,
                  },
                });

              return {
                productId: product!.id,
                productName: product!.name,
                sku: product!.sku,
                unitPrice: product!.unitPrice,
                quantity: item.quantity,
              };
            })
          ),
        },
      },

      include: {
        items: true,
      },
    });
  });
};

export const getChallans = async () => {
  return prisma.challan.findMany({
    include: {
      customer: true,
      items: true,
      createdBy: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};