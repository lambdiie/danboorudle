import Image from "next/image";
import { capitalize } from "@/lib/utils";
import {
  fetchTagData,
  fetchPostData,
  getRandomElement,
} from "@/lib/dataFetching";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function Home() {
  const tags = await fetchTagData();
  const tag1 = getRandomElement(tags);
  const tag2 = getRandomElement(tags);
  const post1 = await fetchPostData(tag1)
  const post2 = await fetchPostData(tag2);
  console.log(post1);
  console.log(post2);

  return (
    <div className="flex flex-col justify-center items-center w-full h-full">
      <main className="flex justify-evenly items-center sm:items-start w-full">
        <Card>
          <CardHeader>
            <CardTitle>{capitalize(tag1.name)}</CardTitle>
            <CardDescription>{capitalize(post1.tag_string_copyright.split(" ")[0])}</CardDescription>
          </CardHeader>
          <CardContent>
            <Image
              src={post1.file_url}
              width={Math.min(post1.image_width, 300)}
              height={Math.min(post1.image_height, 300)}
              alt={tag1.name}
            ></Image>
          </CardContent>
          <CardFooter>Number of posts goes here</CardFooter>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>{capitalize(tag2.name)}</CardTitle>
            <CardDescription>{capitalize(post2.tag_string_copyright.split(" ")[0])}</CardDescription>
          </CardHeader>
          <CardContent>
            <Image
              src={post2.file_url}
              width={Math.min(post2.image_width, 300)}
              height={Math.min(post2.image_height, 300)}
              alt={tag2.name}
            ></Image>
          </CardContent>
          <CardFooter>Number of posts goes here</CardFooter>
        </Card>
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center"></footer>
    </div>
  );
}
