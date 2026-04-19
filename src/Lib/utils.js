import clsx from "clsx";
import { twMerge } from "tailwind-merge";

// cn: دمج classNames متعددة مع دمج tailwind classes بشكل صحيح
export const cn = (...inputs) => {
  return twMerge(clsx(...inputs));
};
