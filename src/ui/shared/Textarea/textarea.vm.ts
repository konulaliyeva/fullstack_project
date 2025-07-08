import { useDebounce } from "@/core/hooks/useDebounce";
import { useUpdateEffect } from "@/core/hooks/useUpdateEffect";
import { useState } from "react";
import { FieldValues, UseFormReturn, useFormContext } from "react-hook-form";
import type { TextareaVMType } from "./teaxarea.type";

export const TextareaVM = ({
  name,
  isDebounce,
  onDebounce,
  onChange,
}: TextareaVMType) => {
  const methods: UseFormReturn<FieldValues, any, undefined> = useFormContext();
  const [innerValue, setInnerValue] = useState<string | null>(null);
  const [dirty, setDirty] = useState(false);
  const debouncedValue = useDebounce<string>(innerValue!, 500);
  const reg = methods ? { ...methods.register?.(name) } : undefined;
  const hasMethods = methods && methods.formState;

  useUpdateEffect(() => {
    if (dirty && isDebounce) {
      onDebounce?.(innerValue!);
    }
  }, [debouncedValue]);

  const changeHandler = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (isDebounce) {
      setInnerValue(e.target.value);
    }
    if (!dirty) {
      setDirty(true);
    }
    onChange?.(e.target.value);
  };

  return {
    reg,
    hasMethods,
    methods,
    changeHandler,
  };
};
