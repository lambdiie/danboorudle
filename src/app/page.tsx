import Image from "next/image";
import prisma from "@/lib/prisma";
import HigherOrLowerGame from "@/components/higherorlowergame";

export default async function Home() {
  const tags = await prisma.tag.findMany();

  return (
    <div className="flex flex-col justify-center items-center w-screen h-screen">
      <HigherOrLowerGame tags={tags} />
    </div>
  );
}
