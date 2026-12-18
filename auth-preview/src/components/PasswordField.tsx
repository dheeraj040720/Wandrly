import { useState } from "react";
import type { ChangeEvent, FocusEvent } from "react";
import { AUTH_COPY } from "../constants";
import { Icon } from "./Icon";
import { InputField } from "./InputField";

type PasswordFieldProps = {
  id: string;
  value: string;
  placeholder: string;
  error?: string;
  disabled?: boolean;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onBlur: (event: FocusEvent<HTMLInputElement>) => void;
};

export function PasswordField({ id, value, placeholder, error, disabled = false, onChange, onBlur }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  return (
    <InputField
      autoComplete={id === "signup-password" ? "new-password" : "current-password"}
      disabled={disabled}
      error={error}
      icon="lock"
      id={id}
      label={AUTH_COPY.signup.passwordLabel}
      name="password"
      onBlur={onBlur}
      onChange={onChange}
      placeholder={placeholder}
      trailing={
        <button
          aria-label={visible ? AUTH_COPY.common.hidePassword : AUTH_COPY.common.showPassword}
          aria-pressed={visible}
          className="wandrly-auth__password-toggle"
          onClick={() => setVisible((shown) => !shown)}
          type="button"
        >
          <Icon name={visible ? "eyeOff" : "eye"} />
        </button>
      }
      type={visible ? "text" : "password"}
      value={value}
    />
  );
}
