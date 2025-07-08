import { ListboxOption } from "@headlessui/react";
import { SelectDataType } from "../select.type";
import { CheckSVG } from "@public/vectors";
import { cn } from "@/core/utils/cn";

const SelectOptionRadio = <T extends SelectDataType>({
    data,
}: {
    data: T;
}) => {
    return (
        <ListboxOption
            value={data}
            disabled={data.disabled}
            className={cn("relative flex items-center justify-between gap-x-2 cursor-pointer select-none text-gray-900 py-2 px-3 rounded-xl data-[focus]:bg-gray-100 data-[selected]:text-brand-600 data-[selected]:bg-brand-50 group",
                data.disabled && "bg-gray-50 cursor-default "
            )}
        >
            {data.name}
            <div>
                <CheckSVG className="opacity-0 group-data-[selected]:opacity-100 size-5 text-[#155EEF]" />
            </div>
        </ListboxOption>
    );
};

export default SelectOptionRadio;
