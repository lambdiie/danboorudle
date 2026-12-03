"use client";

import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Tag } from "@/generated/prisma/client";
import { capitalize } from "@/lib/utils";
import type { GameState } from "@/components/higherorlowergame";
import CountUp from "./ui/CountUp";

export default function CardWrapper({
  tag,
  otherTag,
  order,
  gameState,
  onClick,
  onRevealEnd,
  border,
}: {
  tag: Tag;
  otherTag: Tag;
  order: number;
  gameState: GameState;
  onClick: (tag: Tag, otherTag: Tag) => void;
  onRevealEnd?: () => void;
  border?: "green" | "red" | null;
}) {
  const revealClass =
    border === "green"
      ? "ring-green-500 scale-103 duration-600"
      : border === "red"
        ? "ring-red-500 scale-97 duration-600"
        : "ring-transparent duration-200";

  return (
    <button type="button" onClick={() => onClick(tag, otherTag)}>
      <Card className={`transition ease-in-out hover:-translate-y-1 hover:cursor-pointer ring-4 ${revealClass}`}>
        <CardHeader>
          <CardTitle>{capitalize(tag.name)}</CardTitle>
          <CardDescription>{capitalize(tag.copyright)}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-8">
          <div
            className={`bg-gray-100 w-96 h-96 relative`}
          >
            <Image
              src={tag.image || ""}
              alt={tag.name}
              fill={true}
              style={{ objectFit: "contain" }}
							draggable={false}
              unoptimized
            ></Image>
          </div>
          <h1 className="leading-none font-semibold text-4xl">
            {order === 1 ? (
              tag.count.toLocaleString("en-US")
            ) : gameState !== "guess" ? (
              <CountUp
                to={tag.count}
                from={0}
                duration={1.5}
                separator=","
                easing="easeOut"
                trigger="load"
                onEnd={onRevealEnd}
              />
            ) : (
              "??????"
            )}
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
