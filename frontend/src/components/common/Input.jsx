import { forwardRef } from "react";
import FormField from "./FormField";
import { inputBase } from "./inputStyles";

/** Text-like input. `leftIcon` renders an emoji/icon inside the field. */
const Input = forwardRef(function Input(
  { label, id, hint, error, leftIcon, className = "", inputClassName = "", size = "md", ...props },
  ref
) {
  const height = size === "lg" ? "h-12" : "h-11";
  return (
    <FormField label={label} htmlFor={id} hint={hint} error={error} className={className}>
      <div className="relative">
        {leftIcon && (
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-base" aria-hidden="true">
            {leftIcon}
          </span>
        )}
        <input
          ref={ref}
          id={id}
          className={`${inputBase} ${height} ${leftIcon ? "pl-10" : ""} ${error ? "border-danger" : ""} ${inputClassName}`}
          {...props}
        />
      </div>
    </FormField>
  );
});

export default Input;
