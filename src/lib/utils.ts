import { clsx, type ClassValue } from "clsx";
import { get } from "http";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// capitalize: splits underlines into words and capitalizes the first letter of each word
// ex: trailblazer_(honkai:_star_rail) -> Trailblazer (Honkai: Star Rail)
function capitalize(string: string) {
  return string
    .split("_")
    .map((s) => {
      if (s.charAt(0) == "(" && s.length > 1)
        return s.charAt(0) + s.charAt(1).toUpperCase() + s.slice(2); // capitalize words in brackets e.g. (blue_archive)
      return s.charAt(0).toUpperCase() + s.slice(1);
    })
    .join(" ");
}

function getRandomElement(array: any[]) {
  return array[Math.floor(Math.random() * array.length)];
}

export { capitalize, getRandomElement };
