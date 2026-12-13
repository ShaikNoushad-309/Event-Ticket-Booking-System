import { forwardRef, useState } from "react";
import FormField from "./FormField";
import { inputBase } from "./inputStyles";

/** Password field with an eye toggle for visibility. */
const PasswordInput = forwardRef(function PasswordInput({ label = "Password", id, hint, error, className = "", ...props }, ref) {
  const [visible, setVisible] = useState(false);

  return (
    <FormField label={label} htmlFor={id} hint={hint} error={error} className={className}>
      <div className="relative">
        <input
          ref={ref}
          id={id}
          type={visible ? "text" : "password"}
          className={`${inputBase} h-12 pr-12 ${error ? "border-danger" : ""}`}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-lg transition-colors hover:bg-page"
        >
          {visible ? "🙈" : "👁️"}
        </button>
      </div>
    </FormField>
  );
});

export default PasswordInput;
