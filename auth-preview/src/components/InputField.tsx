import type { ChangeEvent, FocusEvent, ReactNode } from "react";
import { Icon } from "./Icon";

type InputFieldProps = {
  id: string;
  label: string;
  name: string;
  value: string;
  placeholder: string;
  type?: "text" | "email" | "password";
  icon: "user" | "mail" | "lock";
  error?: string;
  autoComplete?: string;
  disabled?: boolean;
  trailing?: ReactNode;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onBlur: (event: FocusEvent<HTMLInputElement>) => void;
};

export function InputField({
  id, label, name, value, placeholder, type = "text", icon, error,
  autoComplete, disabled = false, trailing, onChange, onBlur,
}: InputFieldProps) {
  const errorId = `${id}-error`;
  return (
    <div className="wandrly-auth__field">
      <label htmlFor={id}>{label}</label>
      <div className="wandrly-auth__control">
        <Icon className="wandrly-auth__leading-icon" name={icon} />
        <input
          aria-describedby={error ? errorId : undefined}
          aria-invalid={Boolean(error)}
          autoComplete={autoComplete}
          disabled={disabled}
          id={id}
          name={name}
          onBlur={onBlur}
          onChange={onChange}
          placeholder={placeholder}
          required
          type={type}
          value={value}
        />
        {trailing}
      </div>
      {error && <p className="wandrly-auth__error" id={errorId} role="alert">{error}</p>}
    </div>
  );
}
