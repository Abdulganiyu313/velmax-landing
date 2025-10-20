import { InputHTMLAttributes, forwardRef } from "react";
import clsx from "clsx";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, className, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={props.id}
            className="block text-sm font-semibold text-velmax-primary mb-1"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={clsx(
            "w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-velmax-accent focus:ring-velmax-accent",
            className
          )}
          {...props}
        />
      </div>
    );
  }
);

Input.displayName = "Input";
