"use client";

import { type Tag } from "@/generated/prisma/client";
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
  return (
    <button onClick={() => onClick(tag, otherTag)}>
      <Card className="transition duration-200 ease-in-out hover:-translate-y-1 hover:cursor-pointer">
        <CardHeader>
          <CardTitle>{capitalize(tag.name)}</CardTitle>
          <CardDescription>
            {capitalize(tag.copyright)}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-8">
          <div className="bg-gray-100 w-96 h-96 relative">
            <Image
              src={tag.image || ""}
              alt={tag.name}
              fill={true}
              style={{ objectFit: "contain" }}
            ></Image>
          </div>
          <h1 className="leading-none font-semibold text-4xl">
            {order == 1 ? tag.count.toLocaleString("en-US") : "??????"}
          </h1>
        </CardContent>
        <CardFooter className="justify-center">
          <p>
            Artist:{" "}
            <a
              href={tag.artist_link ?? ""}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500"
            >
              {capitalize(tag.artist || "")}
            </a>
          </p>
        </CardFooter>
      </Card>
    </button>
  );
}
