"use client";

import CountUp from "./ui/countup";

export default function CountDisplay({
  count,
  order, // left = 1, right = 2
}: {
  count: number;
  order: number;
}) {
  return (
    <div className="w-64 h-48 flex flex-col justify-center items-center gap-2 bg-yellow-200">
      <h2 className="text-xl">Post Count:</h2>
      <h1 className="font-semibold text-5xl overflow-hidden text-center">
        {order === 1 ? (
          count.toLocaleString("en-US")
        ) : count ? (
          <CountUp from={0} to={count} separator="," duration={0.1} />
        ) : (
          "??????"
        )}
      </h1>
    </div>
  );
}
