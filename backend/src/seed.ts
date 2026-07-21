import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("admin123", 10);

  const users = [
    {
      name: "Admin",
      email: "admin@erp.com",
      role: Role.ADMIN,
    },
    {
      name: "Sales",
      email: "sales@erp.com",
      role: Role.SALES,
    },
    {
      name: "Warehouse",
      email: "warehouse@erp.com",
      role: Role.WAREHOUSE,
    },
    {
      name: "Accounts",
      email: "accounts@erp.com",
      role: Role.ACCOUNTS,
    },
  ];

  for (const user of users) {
    const exists = await prisma.user.findUnique({
      where: {
        email: user.email,
      },
    });

    if (!exists) {
      await prisma.user.create({
        data: {
          ...user,
          password,
        },
      });

      console.log(`${user.role} created`);
    } else {
      console.log(`${user.role} already exists`);
    }
  }
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });