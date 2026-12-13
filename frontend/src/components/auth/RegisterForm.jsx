import { useState } from "react";
import Input from "../common/Input";
import PasswordInput from "../common/PasswordInput";
import Button from "../common/Button";
import RoleSelector from "./RoleSelector";

/** UI only — handle validation + API call in onSubmit. */
export default function RegisterForm({ onSubmit, onSwitch }) {
  const [role, setRole] = useState("user");

  const {
    register,
    formState: { errors }
  } = useForm();

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(Object.fromEntries(new FormData(e.currentTarget))); // includes `role`
    reset();
  };

  return (
    <div className="animate-fade-in">
      <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-[18px]" noValidate>
        <Input label="Full name" id="reg-name" name="name" placeholder="e.g. Aarav Rao" size="lg" autoComplete="name"
          {...register('name', {
            required: { value: true, message: 'Username is required' },
            minLength: { value: 7, message: "Username must be at least 7 characters long" },
            maxLength: { value: 20, message: "Username must be at most 20 characters long" }
          })} />
        {errors.name && <span className="text-red-700 text-lg">{errors.name.message}</span>}
        <Input label="Email" id="reg-email" name="email" type="email" placeholder="you@example.com" size="lg" autoComplete="email"
          {...register('email', {
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, // Removed backticks
              message: "Invalid email address"
            },
            required: { value: true, message: 'email is required' },
            minLength: { value: 7, message: "email must be at least 7 characters long" },
          })} />
        {errors.email && <span className="text-red-700 text-lg">{errors.email.message}</span>}
        <PasswordInput id="reg-password" name="password" placeholder="At least 8 characters" autoComplete="new-password"
          {...register('password', {
            required: { value: true, message: 'password is required' },
            minLength: { value: 5, message: "password must be at least 5 characters long" },
            maxLength: { value: 20, message: "password must be at most 20 characters long" }
          })} />
        {errors.password && <span className="text-red-700 text-lg">{errors.password.message}</span>}
        <RoleSelector value={role} onChange={setRole} />
        <Button type="submit" size="lg" fullWidth className="mt-1">
          Create account
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{" "}
        <button type="button" onClick={onSwitch} className="cursor-pointer font-semibold text-primary hover:text-primary-hover">
          Log in
        </button>
      </p>
    </div>
  );
}
