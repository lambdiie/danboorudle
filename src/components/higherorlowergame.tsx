"use client";

import { type Tag } from "@/generated/prisma/client";
import { useState } from "react";
import CardWrapper from "./cardwrapper";
import CountDisplay from "./countdisplay";
import { getRandomElement } from "@/lib/utils";
import { CLICK_WAIT_TIME } from "@/lib/constants";

export default function HigherOrLowerGame({ tags }: { tags: Tag[] }) {
  const [tag1, setTag1] = useState<Tag>(getRandomElement(tags));
  const [tag2, setTag2] = useState<Tag>(getRandomElement(tags));
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [win, setWin] = useState(false);
  const [clicked, setClicked] = useState(false);

  async function handleClick(tag: Tag, otherTag: Tag) {
    if (!clicked) {
      setClicked(true);
      await new Promise(resolve => setTimeout(resolve, CLICK_WAIT_TIME)); // Wait for animation to finish
      setClicked(false);

      setTag1(tag2);
      setTag2(getRandomElement(tags, tag2));

      if (tag.count >= otherTag.count) {
        setStreak(streak + 1);
        if (streak >= maxStreak) setMaxStreak(maxStreak + 1);
        setWin(true);
      } else {
        setStreak(0);
        setWin(false);
      }
    }
  }

  return (
    <main className="flex gap-16 items-center w-fit">
      <div className="flex flex-col gap-16 items-center">
        <CardWrapper
          tag={tag1}
          otherTag={tag2}
          onClick={handleClick}
        />
        <CountDisplay count={tag1.count} order={1} />
      </div>

      <div className="flex flex-col items-center">
        {win ? (
          <p className="text-green-500">Win!</p>
        ) : (
          <p className="text-red-500">Lose!</p>
        )}
        <p>Current Streak: {streak}</p>
        <p>Max Streak: {maxStreak}</p>
      </div>
      <div className="flex flex-col gap-16 items-center">
        <CardWrapper
          tag={tag2}
          otherTag={tag1}
          onClick={handleClick}
        />
        <CountDisplay count={clicked ? tag2.count : 0} order={2} />
      </div>
    </main>
  );
}
