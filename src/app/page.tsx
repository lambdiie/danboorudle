import HigherOrLowerGame from "@/components/higherorlowergame";
import prisma from "@/lib/prisma";
import { getRandomElement } from "@/lib/utils";

export default async function Home() {
	const tags = await prisma.tag.findMany();

	return (
		<div className="flex flex-col justify-center items-center w-screen h-screen">
			<HigherOrLowerGame
				tags={tags}
				initialTag1={getRandomElement(tags)}
				initialTag2={getRandomElement(tags)}
			/>
		</div>
	);
}
