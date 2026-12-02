"use client";

import { useEffect, useRef, useState } from "react";
import type { Tag } from "@/generated/prisma/client";
import { getRandomElement } from "@/lib/utils";
import CardWrapper from "./cardwrapper";

export type GameState = "guess" | "reveal" | "result" | "fade";
export type Result = "win" | "lose" | null;

export default function HigherOrLowerGame({
	tags,
	initialTag1,
	initialTag2,
}: {
	tags: Tag[];
	initialTag1: Tag;
	initialTag2: Tag;
}) {
	const [tag1, setTag1] = useState<Tag>(initialTag1);
	const [tag2, setTag2] = useState<Tag>(initialTag2);

	const [streak, setStreak] = useState(0);
	const [maxStreak, setMaxStreak] = useState(0);
	const [gameState, setGameState] = useState<GameState>("guess");
	const [result, setResult] = useState<Result>(null);
	const [pendingWin, setPendingWin] = useState(false);

	const nextTagRef = useRef<Tag | null>(null);
	const preloadedImageRef = useRef<HTMLImageElement | null>(null);

	function handleClick(tag: Tag, otherTag: Tag) {
		if (gameState !== "guess") return;

		// Pick the next hidden tag now so its image can download during
		// the reveal/result/fade phases instead of after the swap.
		const pool = tags.filter((t) => t.id !== tag2.id);
		const upcoming = getRandomElement(pool.length > 0 ? pool : tags);
		nextTagRef.current = upcoming;

		if (upcoming.image) {
			const img = new window.Image();
			img.src = upcoming.image;
			preloadedImageRef.current = img;
		}

		setPendingWin(tag.count >= otherTag.count);
		setGameState("reveal");
	}

	function handleRevealEnd() {
		setGameState("result");

		if (pendingWin) {
			const next = streak + 1;
			setStreak(next);
			setMaxStreak((m) => Math.max(m, next));
			setResult("win");
		} else {
			setStreak(0);
			setResult("lose");
		}
	}

	useEffect(() => {
		if (gameState === "result") {
			const timer = setTimeout(() => setGameState("fade"), 1200);
			return () => clearTimeout(timer);
		}

		if (gameState === "fade") {
			const timer = setTimeout(() => {
				const next = nextTagRef.current;
				setTag1(tag2);
				if (next) setTag2(next);
				nextTagRef.current = null;
				setResult(null);
				setGameState("guess");
			}, 200);

			return () => clearTimeout(timer);
		}
	}, [gameState, tag2]);

	return (
		<main className="flex gap-16 items-center w-fit">
			<CardWrapper
				tag={tag1}
				otherTag={tag2}
				order={1}
				gameState={gameState}
				onClick={handleClick}
				border={gameState === "result" ? (tag1.count >= tag2.count ? "green" : "red") : null}
			/>
			<div className="flex flex-col items-center">
				{result === "win" ? (
					<p className="text-green-500">Win!</p>
				) : result === "lose" ? (
					<p className="text-red-500">Lose!</p>
				) : null}
				<p>Current Streak: {streak}</p>
				<p>Max Streak: {maxStreak}</p>
			</div>
			<CardWrapper
				tag={tag2}
				otherTag={tag1}
				order={2}
				gameState={gameState}
				onClick={handleClick}
				onRevealEnd={handleRevealEnd}
				border={gameState === "result" ? (tag2.count >= tag1.count ? "green" : "red") : null}
			/>
		</main>
	);
}
