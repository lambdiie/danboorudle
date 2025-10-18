import Image from "next/image";
import {
  fetchTagData,
} from "@/lib/dataFetching";
import HigherOrLowerGame from "@/components/higherorlowergame";

export default async function Home() {
  const tags = await fetchTagData();

  return (
    <div className="flex flex-col justify-center items-center w-screen h-screen">
      <HigherOrLowerGame tags={tags} />
    </div>
  );
}
