import { forwardRef } from "react";
import FormField from "./FormField";
import { inputBase } from "./inputStyles";

/** Native select with custom arrow. options: string[] | {value,label}[] */
const Select = forwardRef(function Select(
  { label, id, hint, error, options = [], className = "", selectClassName = "", ...props },
  ref
) {
  return (
    <FormField label={label} htmlFor={id} hint={hint} error={error} className={className}>
      <div className="relative">
        <select ref={ref} id={id} className={`${inputBase} h-11 cursor-pointer appearance-none pr-10 ${selectClassName}`} {...props}>
          {options.map((opt) => {
            const { value, label: text } = typeof opt === "string" ? { value: opt, label: opt } : opt;
            return (
              <option key={value} value={value}>
                {text}
              </option>
            );
          })}
        </select>
        <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-muted" aria-hidden="true">
          ▼
        </span>
      </div>
    </FormField>
  );
});

export default Select;
