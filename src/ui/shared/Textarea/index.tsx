import { cn } from "@/core/utils/cn";
import type { TextareaType } from "./teaxarea.type";
import { TextareaVM } from "./textarea.vm";

const Textarea = ({
  label,
  name,
  isDebounce = false,
  onChange,
  className,
  onDebounce,
  ...props
}: TextareaType) => {
  const { reg, hasMethods, methods, changeHandler } = TextareaVM({
    name,
    isDebounce,
    onDebounce,
    onChange,
  });

  return (
    <div className="w-full">
      <div
        className={cn(
          `border border-gray-300 rounded-xl w-full px-4 pt-4 h-30 peer text-15px400 resize-none font-inter bg-gray-50
           placeholder-gray-500  hover:placeholder-black
           ${
             hasMethods &&
             Boolean(methods.formState.errors[name]) &&
             "border-red-500"
           }`,
          className
        )}
      >
        <div className="relative h-full flex-grow">
          <textarea
            aria-label={name}
            id={name}
            placeholder={label ? " " : props.placeholder}
            className={cn(
              "w-full h-full peer text-15px400 bg-transparent resize-none placeholder:text-16px400 placeholder:text-gray-500 ",
              label ? "pt-3" : "",
              className
            )}
            onChange={changeHandler}
            {...props}
            {...reg}
          />

          {label && (
            <label
              htmlFor={name}
              className="absolute text-16px500 text-gray-500 hover:text-black duration-300 transform -translate-y-1/2 scale-75 top-0 -left-0.5 z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:top-3 peer-placeholder-shown:-translate-y-1/2 peer-focus:top-0 peer-focus:scale-75"
            >
              {label}
            </label>
          )}
        </div>
      </div>
      {hasMethods && methods.formState.errors[name] && (
        <span role="alert" className="text-error-500 text-14px400">
          {methods.formState.errors[name]!.message as string}
        </span>
      )}
    </div>
  );
};

export default Textarea;
