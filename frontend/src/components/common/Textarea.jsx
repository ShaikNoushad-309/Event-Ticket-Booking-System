import { forwardRef } from "react";
import FormField from "./FormField";
import { inputBase } from "./inputStyles";

const Textarea = forwardRef(function Textarea({ label, id, hint, error, className = "", rows = 4, ...props }, ref) {
  return (
    <FormField label={label} htmlFor={id} hint={hint} error={error} className={className}>
      <textarea ref={ref} id={id} rows={rows} className={`${inputBase} resize-none py-3`} {...props} />
    </FormField>
  );
});

export default Textarea;
