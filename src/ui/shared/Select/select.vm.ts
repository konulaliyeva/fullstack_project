import { useState } from "react";
import type { SelectDataType, SelectVMType } from "./select.type";
import { FieldValues, UseFormReturn, useFormContext } from "react-hook-form";
import { useUpdateEffect } from "@/core/hooks/useUpdateEffect";

export const SelectVM = <T extends SelectDataType>({
  data,
  name,
  value,
  multiple,
  onChange,
  label,
  placeholder,
  valueType
}: SelectVMType<T>) => {
  type initialValueType = T | T[];
  const resetValue = multiple ? [] : ({ id: null, name: "" } as unknown as T);
  const methods: UseFormReturn<FieldValues, any, undefined> = useFormContext();
  const hasMethods = methods && methods.formState;
  const mainValue = hasMethods ? methods.getValues(name) : value;

  const deepFind = (
    data: T[],
    value: any,
    valueType?: keyof T
  ): T | undefined => {
    for (const item of data) {
      if (valueType) {
        if (item[valueType] === value) return item;
      } else if ((item as any) === value) {
        return item;
      }

      if (Array.isArray((item as any).child)) {
        const found = deepFind((item as any).child, value, valueType);
        if (found) return found;
      }
    }
    return undefined;
  };

  const initialValue = (
    val: initialValueType | null | number | string | undefined
  ): initialValueType => {
    if (multiple) {
      if (!val) return [] as T[];
      if (Array.isArray(val)) {
        return val.map((v) =>
          valueType && valueType !== "object"
            ? (deepFind(data, v, valueType as keyof T) as T) || (v as T)
            : (v as T)
        ) as T[];
      }
      return [];
    }

    if (val === undefined || val === null) {
      return { id: null, name: "" } as unknown as T;
    }

    if (valueType === "object") {
      return val as T;
    }

    return valueType
      ? (deepFind(data, val, valueType as keyof T) as T) ||
      ({ id: null, name: "" } as unknown as T)
      : ({ id: null, name: "" } as unknown as T);
  };
  const [innerValue, setInnerValue] = useState<initialValueType>(() =>
    initialValue(mainValue)
  );

  const handleSelect = (val: SelectDataType | SelectDataType[]): void => {
    const selectedValue = Array.isArray(val)
      ? val.map((v) =>
        valueType && valueType !== "object" ? v[valueType] : v
      )
      : valueType && valueType !== "object"
        ? (val as SelectDataType)[valueType]
        : val;

    if (methods) {
      methods.setValue(name, selectedValue);
      methods.trigger(name);
    }

    setInnerValue(val as initialValueType);

    if (multiple) {
      (onChange as (value: SelectDataType[]) => void)?.(val as SelectDataType[]);
    } else {
      (onChange as (value: SelectDataType | null) => void)?.(val as SelectDataType);
    }
  }


  const resetHandler = (e: React.MouseEvent<HTMLElement>): void => {
    e.stopPropagation();
    if (methods) {
      methods.setValue(name, multiple ? [] : null);
      methods.trigger(name);
    }
    setInnerValue(resetValue);
    if (multiple) {
      (onChange as (value: T[]) => void)?.([]);
    } else {
      (onChange as (value: T | null) => void)?.({ id: null, name: "" } as unknown as T);
    }
  };


  useUpdateEffect(() => {
    if (hasMethods && !methods.getValues(name)) {
      setInnerValue(resetValue);
    }
  }, [methods?.formState.isSubmitSuccessful]);

  useUpdateEffect(() => {
    setInnerValue(mainValue !== null ? initialValue(mainValue) : resetValue);
  }, [mainValue, data]);

  const getValueLabel = () => {
    if (Array.isArray(innerValue)) {
      return innerValue.length === 1
        ? innerValue[0].name
        : innerValue.length > 1
          ? `${innerValue.length} seçim`
          : label || placeholder || "Seçin";
    }
    return innerValue.id !== null
      ? innerValue.name
      : label || placeholder || "Seçin";
  };

  return {
    methods,
    innerValue,
    handleSelect,
    resetHandler,
    hasMethods,
    getValueLabel,
  };
};
