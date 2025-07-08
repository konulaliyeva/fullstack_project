import { ListboxOption } from "@headlessui/react";
import { SelectDataType } from "../select.type";
import { cn } from "@/core/utils/cn";

const SelectOptionBase = <T extends SelectDataType>({ data }: { data: T }) => {
  return (
    <ListboxOption
      value={data}
      disabled={data.disabled}
      className={
        cn("relative cursor-pointer select-none text-gray-900 text-16px500 px-2 py-2.5 rounded data-[focus]:bg-gray-100 data-[selected]:bg-blue-50",
          data.disabled && "bg-gray-400 text-error-700"
        )
      }
    >
      {data.name}
    </ListboxOption>
  );
};

export default SelectOptionBase;
