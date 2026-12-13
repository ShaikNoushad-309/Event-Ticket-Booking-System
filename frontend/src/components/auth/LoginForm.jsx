import Input from "../common/Input";
import PasswordInput from "../common/PasswordInput";
import Button from "../common/Button";
import { useState } from "react";
import {useForm} from 'react-hook-form';

/** UI only — handle validation + API call in onSubmit. */
export default function LoginForm({ onSubmit, onSwitch }) {
  const {
    handleSubmit,
    register,
    formState: { errors,reset }
  } = useForm();

  //  const handleSubmit = (e) => {
  //   e.preventDefault();
  //   onSubmit?.(Object.fromEntries(new FormData(e.currentTarget))); // includes `role`
  //   reset();
  // };

 

  return (
    <div className="animate-fade-in">
      <form onSubmit={handleSubmit(onSubmit)} className="mt-7 flex flex-col gap-[18px]" noValidate>
        <Input label="Email" id="login-email" name="email" type="email" placeholder="you@example.com" size="lg" autoComplete="email"
          {...register('email', {
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, // Removed backticks
              message: "Invalid email address"
            },
            required: { value: true, message: 'email is required' },
            minLength: { value: 7, message: "email must be at least 7 characters long" },
          })} />
        {errors.email && <span className="text-red-700 text-lg">{errors.email.message}</span>}
        <PasswordInput id="login-password" name="password" placeholder="Enter your password" autoComplete="current-password"
          {...register('password', {
            required: { value: true, message: 'password is required' },
            minLength: { value: 5, message: "password must be at least 5 characters long" },
            maxLength: { value: 20, message: "password must be at most 20 characters long" }
          })} />
        {errors.password && <span className="text-red-700 text-lg">{errors.password.message}</span>}
        <Button type="submit" size="lg" fullWidth className="mt-1">
          Log in
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">
        New to EventBook?{" "}
        <button type="button" onClick={onSwitch} className="cursor-pointer font-semibold text-primary hover:text-primary-hover">
          Create an account
        </button>
      </p>
    </div>
  );
}
