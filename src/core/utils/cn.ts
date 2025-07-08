import type { ClassNameValue } from "tailwind-merge";
import merge from "../lib/twMerge.config";

export const cn = (...inputs: ClassNameValue[]) => {
  return merge(inputs);
};
