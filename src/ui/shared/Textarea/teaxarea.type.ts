import type { TextareaHTMLAttributes } from "react";

//TODO: if onDebounce works isDebounce required

export type TextareaType = Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  "value" | "onChange"
> & {
  label?: string;
  name: string;
  isDebounce?: boolean;
  className?: string;
  onChange?: (value: string) => void;
  onDebounce?: (value: string) => void;
};

export type TextareaVMType = Pick<
  TextareaType,
  "name" | "isDebounce" | "onDebounce" | "onChange"
>;
