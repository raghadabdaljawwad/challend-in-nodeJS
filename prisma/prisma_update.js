import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function run() {
  const user = await prisma.user.update({
    where: { id: 1 },
    data: { verified: true }
  });
  console.log(user);
}

run();
