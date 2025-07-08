import { ListboxOption } from "@headlessui/react";
import { SelectDataType } from "../select.type";
import { CheckSVG } from "@public/vectors";

const SelectOptionCheckable = <T extends SelectDataType>({
  data,
}: {
  data: T;
}) => {
  return (
    <ListboxOption
      value={data}
      disabled={data.disabled}
      className="relative flex items-center gap-x-2 cursor-pointer rounded select-none text-16px500 text-gray-900 px-2 py-2.5 data-[focus]:bg-gray-100 group"
    >
      <span className="shrink-0 flex justify-center items-center size-4 border border-gray-200 rounded-[4px] group-data-[selected]:border-teal-600 group-data-[selected]:bg-teal-600">
        <CheckSVG className="opacity-0 group-data-[selected]:opacity-100 size-3 text-teal-500" />
      </span>
      {data.name}
    </ListboxOption>
  );
};

export default SelectOptionCheckable;
