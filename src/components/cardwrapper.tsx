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
  onClick,
}: {
  tag: Tag;
  otherTag: Tag;
  onClick: (tag: Tag, otherTag: Tag) => void;
}) {
  return (
    <button onClick={() => onClick(tag, otherTag)}>
      <Card className="transition duration-200 ease-in-out hover:-translate-y-1 hover:cursor-pointer">
        <CardContent className="flex flex-col gap-8">
          <div className="bg-gray-100 w-96 h-96 relative">
            <Image
              src={tag.image || ""}
              alt={tag.name}
              fill={true}
              style={{ objectFit: "contain" }}
            ></Image>
          </div>
          <CardHeader>
            <CardTitle className="text-xl">{capitalize(tag.name)}</CardTitle>
            <CardDescription>{capitalize(tag.copyright)}</CardDescription>
          </CardHeader>
        </CardContent>
        {/* <CardFooter className="text-gray-400 justify-center">
          Click to choose
        </CardFooter> */}
      </Card>
    </button>
  );
}
