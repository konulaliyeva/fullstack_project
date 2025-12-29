import { default as ReactDatePicker } from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./date_picker.css";
import type { DatePickerType } from "./date_picker.type";
import { az } from "date-fns/locale";
import DatePickerVM from "./date_picker.vm";
import { cn } from "@/core/utils/cn";
import { handleError } from "@/core/helpers/handleError";
import { CalendarSVG } from "@public/vectors";
const DATE_FORMAT = "dd.MM.yyyy";

const DatePicker = ({
  placeholder,
  value,
  setValue,
  minDate,
  disabled = false,
  className = "",
  name, // Add name prop for react-hook-form integration
}: DatePickerType) => {
  const {
    dateRef,
    containerRef,
    handleBlur,
    handleCalendarClose,
    handleCalendarOpen,
    handleChange,
    handleChangeRaw,
    handleKeyDown,
    handleSelect,
    hasMethods,
    isOpen,
    setIsOpen,
    mainValue,
    methods,
    parseStringToDate,
  } = DatePickerVM({ DATE_FORMAT, value, setValue, name, minDate });

  return (
    <div className="w-full" ref={containerRef}>
      <div
        className={cn(
          "h-14 flex justify-between px-4 items-center border rounded-lg bg-gray-100 cursor-pointer",
          hasMethods && name && handleError(name, methods!)
            ? "border-error-600"
            : "border-transparent",
          disabled && "[&_input]:cursor-not-allowed select-none text-gray-500",
          className
        )}
      >
        <ReactDatePicker
          toggleCalendarOnIconClick={true}
          ref={dateRef}
          placeholderText={placeholder}
          selected={parseStringToDate(mainValue)} // ✅ həmişə Date
          disabled={disabled}
          dateFormat={DATE_FORMAT}
          locale={az}
          showMonthDropdown
          showYearDropdown
          dropdownMode="select"
          open={isOpen}
          onCalendarOpen={handleCalendarOpen}
          onCalendarClose={handleCalendarClose}
          onKeyDown={handleKeyDown}
          onChangeRaw={handleChangeRaw}
          onBlur={handleBlur}
          onChange={handleChange}
          onSelect={handleSelect}
          minDate={minDate}
          className="w-full border-none outline-none focus:ring-0 placeholder:!text-gray-400 cursor-pointer"
          wrapperClassName="w-full"
          autoComplete="off"
        />
        <CalendarSVG
          className={cn(
            "flex-shrink-0 ml-2",
            hasMethods && name && handleError(name, methods!)
              ? "text-error-600"
              : "text-gray-500"
          )}
          onClick={() => {
            setIsOpen(!isOpen);
          }}
        />
      </div>
      {hasMethods && name && handleError(name, methods!) ? (
        <span role="alert" className="text-error-600">
          {handleError(name, methods!)}
        </span>
      ) : null}
    </div>
  );
};

export default DatePicker;
