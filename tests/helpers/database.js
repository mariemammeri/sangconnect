import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();

export async function cleanDatabase() {
    await prisma.donor.deleteMany();
    await prisma.user.deleteMany();
}