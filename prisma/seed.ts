import { PrismaClient, Prisma } from "@/generated/prisma/client";
import { fetchTagData } from "./dataFetching";

const prisma = new PrismaClient();

export async function main() {
  const tagData: Prisma.TagCreateInput[] = await fetchTagData();

  for (const t of tagData) {
    await prisma.tag.create({ data: t });
  }
}

main();
