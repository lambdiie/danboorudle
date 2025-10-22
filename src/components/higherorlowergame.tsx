'use client'

import { type Tag } from "@/generated/prisma/client";
import { useState } from "react";
import CardWrapper from "./cardwrapper";
import { getRandomElement } from "@/lib/utils";

export default function HigherOrLowerGame({ tags }: { tags: Tag[] }) {
  const [tag1, setTag1] = useState<Tag>(getRandomElement(tags));
  const [tag2, setTag2] = useState<Tag>(getRandomElement(tags));
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [win, setWin] = useState(false);

  function handleClick(tag: Tag, otherTag: Tag) {
    setTag1(tag2);
    setTag2(getRandomElement(tags));

    if (tag.count >= otherTag.count) {
      setStreak(streak + 1);
      if (streak >= maxStreak) setMaxStreak(maxStreak + 1);
      setWin(true);
    } else {
      setStreak(0);
      setWin(false);
    }
  }

  return (
    <main className="flex gap-16 items-center w-fit">
      <CardWrapper
        tag={tag1}
        otherTag={tag2}
        order={1}
        onClick={handleClick}
      />
      <div className="flex flex-col items-center">
        {win ? <p className="text-green-500">Win!</p> : <p className="text-red-500">Lose!</p>}
        <p>Current Streak: {streak}</p>
        <p>Max Streak: {maxStreak}</p>
      </div>
      <CardWrapper
        tag={tag2}
        otherTag={tag1}
        order={2}
        onClick={handleClick}
      />
    </main>
  );
}
