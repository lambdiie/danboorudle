import HigherOrLowerGame from "@/components/higherorlowergame";
import prisma from "@/lib/prisma";
import { getRandomElement } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function Home() {
	const tags = await prisma.tag.findMany();

	if (tags.length === 0) {
		return <p>No tags found.</p>;
	}

	const initialTag1 = getRandomElement(tags);
	const otherTags = tags.filter((t) => t.id !== initialTag1.id);
	const initialTag2 = getRandomElement(otherTags.length > 0 ? otherTags : tags);

	return (
		<div className="flex flex-col justify-center items-center w-screen h-screen">
			<HigherOrLowerGame
				tags={tags}
				initialTag1={initialTag1}
				initialTag2={initialTag2}
			/>
		</div>
	);
}
