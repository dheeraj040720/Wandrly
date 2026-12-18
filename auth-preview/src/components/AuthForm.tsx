import { useState } from "react";
import type { ChangeEvent, FocusEvent, FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AUTH_COPY, type AuthMode } from "../constants";
import { createAuthSession } from "../authSession";
import { CountrySelect } from "./CountrySelect";
import { InputField } from "./InputField";
import { PasswordField } from "./PasswordField";
import { GoogleAccountDialog } from "./GoogleAccountDialog";

type FieldName = "name" | "email" | "password";
type FormValues = Record<FieldName, string> & { country: string };
type FormErrors = Partial<Record<FieldName, string>>;

const initialValues: FormValues = { name: "", email: "", password: "", country: "" };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(field: FieldName, value: string, mode: AuthMode): string | undefined {
  if (field === "name" && mode === "signup" && !value.trim()) return AUTH_COPY.common.invalidName;
  if (field === "email" && !emailPattern.test(value.trim())) return AUTH_COPY.common.invalidEmail;
  if (field === "password" && value.length < 8) return AUTH_COPY.common.weakPassword;
  return undefined;
}

export function AuthForm({ mode }: { mode: AuthMode }) {
  const navigate = useNavigate();
  const isSignup = mode === "signup";
  const copy = AUTH_COPY[mode];
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [googleDialogOpen, setGoogleDialogOpen] = useState(false);

  function updateField(field: FieldName, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setStatus("");
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function handleInputChange(field: FieldName) {
    return (event: ChangeEvent<HTMLInputElement>) => updateField(field, event.target.value);
  }

  function handleBlur(field: FieldName) {
    return (event: FocusEvent<HTMLInputElement>) => {
      const message = validateField(field, event.currentTarget.value, mode);
      setErrors((current) => ({ ...current, [field]: message }));
    };
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");
    const fields: FieldName[] = isSignup ? ["name", "email", "password"] : ["email", "password"];
    const nextErrors: FormErrors = {};
    fields.forEach((field) => {
      const message = validateField(field, values[field], mode);
      if (message) nextErrors[field] = message;
    });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      document.getElementById(`${mode}-${Object.keys(nextErrors)[0]}`)?.focus();
      return;
    }

    setLoading(true);
    await new Promise((resolve) => window.setTimeout(resolve, 1000));
    setLoading(false);

    if (!isSignup && !(values.email.trim() === "demo@wandrly.com" && values.password === "Wandrly123")) {
      setErrors({ password: AUTH_COPY.common.wrongLogin });
      document.getElementById("login-password")?.focus();
      return;
    }
    createAuthSession(values.email, isSignup ? values.name : undefined);
    navigate("/account", { replace: true });
  }

  const switchPath = isSignup ? "/login" : "/signup";

  return (
    <section aria-labelledby="auth-title" className="wandrly-auth__form-wrap">
      <h1 className="wandrly-auth__title" id="auth-title">{copy.title}</h1>
      <p className="wandrly-auth__intro">
        {copy.intro} <Link to={switchPath}>{copy.switchLabel}</Link>
      </p>

      <form className="wandrly-auth__form" noValidate onSubmit={handleSubmit}>
        {isSignup && (
          <InputField
            autoComplete="name"
            error={errors.name}
            icon="user"
            disabled={loading}
            id="signup-name"
            label={AUTH_COPY.signup.nameLabel}
            name="name"
            onBlur={handleBlur("name")}
            onChange={handleInputChange("name")}
            placeholder={AUTH_COPY.signup.namePlaceholder}
            value={values.name}
          />
        )}

        <InputField
          autoComplete="email"
          error={errors.email}
          icon="mail"
          disabled={loading}
          id={`${mode}-email`}
          label={copy.emailLabel}
          name="email"
          onBlur={handleBlur("email")}
          onChange={handleInputChange("email")}
          placeholder={copy.emailPlaceholder}
          type="email"
          value={values.email}
        />

        <PasswordField
          error={errors.password}
          disabled={loading}
          id={`${mode}-password`}
          onBlur={handleBlur("password")}
          onChange={handleInputChange("password")}
          placeholder={copy.passwordPlaceholder}
          value={values.password}
        />

        {!isSignup && (
          <div className="wandrly-auth__forgot-row">
            <Link to="#forgot-password" onClick={(event) => event.preventDefault()}>{AUTH_COPY.login.forgotPassword}</Link>
          </div>
        )}

        {isSignup && (
          <CountrySelect
            disabled={loading}
            onChange={(event: ChangeEvent<HTMLSelectElement>) => setValues((current) => ({ ...current, country: event.target.value }))}
            value={values.country}
          />
        )}

        <button aria-busy={loading} className="btn btn--primary btn--block wandrly-auth__submit" disabled={loading} type="submit">
          {loading && <span aria-hidden="true" className="wandrly-auth__spinner" />}
          {loading ? AUTH_COPY.common.loading : copy.submit}
        </button>
      </form>

      <div className="wandrly-auth__divider"><span>{AUTH_COPY.common.divider}</span></div>
      <button className="btn btn--outline btn--block wandrly-auth__google" onClick={() => setGoogleDialogOpen(true)} type="button">
        <svg aria-hidden="true" className="wandrly-auth__google-mark" viewBox="0 0 24 24">
          <path fill="currentColor" d="M21.6 12.2c0-.7-.1-1.4-.2-2.1H12v4h5.4a4.6 4.6 0 0 1-2 3v2.6h3.3c1.9-1.8 2.9-4.4 2.9-7.5Z" />
          <path fill="currentColor" d="M12 22c2.7 0 5-.9 6.7-2.3l-3.3-2.6c-.9.6-2.1.9-3.4.9-2.6 0-4.8-1.8-5.6-4.1H3v2.7A10 10 0 0 0 12 22Z" />
          <path fill="currentColor" d="M6.4 13.9a6 6 0 0 1 0-3.8V7.4H3a10 10 0 0 0 0 9.2l3.4-2.7Z" />
          <path fill="currentColor" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A9.6 9.6 0 0 0 12 2a10 10 0 0 0-9 5.4l3.4 2.7C7.2 7.8 9.4 6 12 6Z" />
        </svg>
        {AUTH_COPY.common.google}
      </button>

      {isSignup && (
        <p className="wandrly-auth__terms">
          {AUTH_COPY.common.termsPrefix} <a href="#terms">{AUTH_COPY.common.terms}</a> {AUTH_COPY.common.termsJoin} <a href="#privacy">{AUTH_COPY.common.privacy}</a>.
        </p>
      )}

      {!isSignup && <p className="wandrly-auth__demo">{AUTH_COPY.demoCredentials}</p>}
      <p aria-live="polite" className={status.includes("incorrect") ? "wandrly-auth__status is-error" : "wandrly-auth__status"} role="status">{status}</p>
      <GoogleAccountDialog
        onClose={() => setGoogleDialogOpen(false)}
        onContinue={() => {
          createAuthSession(AUTH_COPY.common.googleDemoEmail, AUTH_COPY.common.googleDemoName);
          navigate("/account", { replace: true });
        }}
        open={googleDialogOpen}
      />
    </section>
  );
}
