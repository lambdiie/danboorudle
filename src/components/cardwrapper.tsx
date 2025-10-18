"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import { capitalize } from "@/lib/utils";
import { fetchPostData } from "@/lib/dataFetching";

export default function CardWrapper({
  tag,
  otherTag,
  order,
  onClick,
}: {
  tag: Tag;
  otherTag: Tag,
  order: number,
  onClick: (tag: Tag, otherTag: Tag) => void,
}) {
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(false);

  // Temporary solution, ideally want to set up a database then fetch using api routes or server components
  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const postData = await fetchPostData(tag);
        setPost(postData);
      }
      finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [tag])

  if (loading || post == null) return <p>Loading...</p>
  console.log(post)

  return (
    <button onClick={() => onClick(tag, otherTag)}>
      <Card className="transition duration-200 ease-in-out hover:-translate-y-1 hover:cursor-pointer">
        <CardHeader>
          <CardTitle>{capitalize(tag.name)}</CardTitle>
          <CardDescription>
            {capitalize(post.tag_string_copyright.split(" ")[0])}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-8">
          <div className="bg-gray-100 w-96 h-96 relative">
            <Image
              src={post.file_url}
              alt={tag.name}
              fill={true}
              style={{ objectFit: "contain" }}
            ></Image>
          </div>
          <h1 className="leading-none font-semibold text-4xl">
            {order == 1 ? tag.post_count.toLocaleString("en-US") : "??????"}
          </h1>
        </CardContent>
        <CardFooter className="justify-center">
          <p>
            Artist:{" "}
            <a
              href={post.source}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500"
            >
              {capitalize(post.tag_string_artist.split(" ")[0])}
            </a>
          </p>
        </CardFooter>
      </Card>
    </button>
  );
}
