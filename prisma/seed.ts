import { PrismaNeon } from "@prisma/adapter-neon";
import { type Prisma, PrismaClient } from "@/generated/prisma/client";
import { fetchTagData } from "./fetch_tag_data";

const adapter = new PrismaNeon({
	connectionString: process.env.DATABASE_URL as string,
});
const prisma = new PrismaClient({ adapter });

export async function main() {
	const tagData: Prisma.TagCreateInput[] = await fetchTagData();

	for (const t of tagData) {
		await prisma.tag.create({ data: t });
	}
}

main();
