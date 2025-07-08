import {
  Listbox,
  ListboxButton,
  ListboxOptions,
  Transition,
} from "@headlessui/react";
import { Fragment, ReactElement } from "react";
import { SelectVM } from "./select.vm";
import type { SelectDataType, SelectType } from "./select.type";
import SelectOptionFactory from "./options/select_option.factory";
import { SelectOptionVariantEnum } from "@/data/enum/select_option_variant.enum";
import { handleError } from "@/core/helpers/handleError";
import { cn } from "@/core/utils/cn";
import { CloseSVG, UpChevronSVG } from "@public/vectors";
import { clsx } from "clsx";

const Select = <T extends SelectDataType>({
  name,
  label,
  data,
  className,
  buttonClassName,
  labelClassName,
  placeholder,
  trailing,
  disabled,
  valueType = "id",
  hasReset = true,
  multiple = false,
  variant = SelectOptionVariantEnum.BASE,
  value,
  onChange,
}: SelectType<T>): ReactElement => {
  const {
    methods,
    innerValue,
    handleSelect,
    resetHandler,
    hasMethods,
    getValueLabel,
  } = SelectVM({
    data,
    value,
    name,
    multiple,
    onChange,
    valueType,
    label,
    placeholder,
  });

  const hasError =
    hasMethods &&
    handleError(name, methods) &&
    methods.formState.submitCount > 0;

  return (
    <div className={cn("w-full", className)}>
      <Listbox
        value={innerValue}
        onChange={handleSelect}
        disabled={disabled}
        multiple={multiple}
      >
        <div className="relative">
          <ListboxButton
            className={cn(
              "relative group disabled:bg-gray-100 flex items-center justify-between w-full cursor-pointer h-14 rounded-[10px] bg-white p-5 border text-left sm:text-sm",
              hasError ? "border-red-500" : "border-gray-300",
              buttonClassName
            )}
          >
            {label && (
              <span
                className={cn(
                  "block absolute text-gray-500 text-11px400 duration-100",
                  (
                    Array.isArray(innerValue)
                      ? !innerValue.length
                      : innerValue?.id === null
                  )
                    ? "opacity-0"
                    : "top-1/2 -translate-y-[20px] px-1 left-2 text-xs"
                )}
              >
                {label}
              </span>
            )}
            <span
              className={clsx(
                "block truncate duration-100",
                {
                  "translate-y-1.5":
                    (Array.isArray(innerValue)
                      ? innerValue.length > 0
                      : innerValue?.id !== null) && label,
                  "text-gray-500":
                    (Array.isArray(innerValue)
                      ? !innerValue.length
                      : innerValue?.id === null) && !label,
                },
                labelClassName
              )}
            >
              {getValueLabel()}
            </span>
            <div className="flex items-center gap-x-2 ml-auto">
              {!Array.isArray(innerValue) &&
                innerValue?.id !== null &&
                hasReset && (
                  <button
                    onClick={resetHandler}
                    className={cn(
                      "bg-gray-200 rounded-full size-6 flex items-center justify-center",
                      disabled ? "cursor-not-allowed" : "cursor-pointer"
                    )}
                  >
                    <CloseSVG className="size-3" />
                  </button>
                )}
              <span className="pointer-events-none relative duration-300 ease-in flex items-center group-data-[open]:rotate-180 rotate-0">
                <UpChevronSVG className="size-5 rotate-180" />
              </span>
              <span className="cursor-pointer">{trailing}</span>
            </div>
          </ListboxButton>

          <Transition
            as={Fragment}
            leave="transition ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <ListboxOptions
              anchor="bottom start"
              className="[--anchor-gap:4px] w-[--button-width] flex flex-col gap-y-1 !max-h-60 overflow-auto rounded bg-white p-1 ring-1 ring-black/5 z-50"
            >
              {data.length ? (
                data.map((d) => (
                  <SelectOptionFactory key={d.id} data={d} variant={variant} />
                ))
              ) : (
                <p className="text-center">Məlumat yoxdur</p>
              )}
            </ListboxOptions>
          </Transition>
        </div>
      </Listbox>
      {hasError && (
        <span role="alert" className="text-red-500 text-14px400">
          {handleError(name, methods)}
        </span>
      )}
    </div>
  );
};

export default Select;
