import type { ChangeEvent } from "react";
import { AUTH_COPY, COUNTRIES } from "../constants";
import { Icon } from "./Icon";

type CountrySelectProps = {
  value: string;
  disabled?: boolean;
  onChange: (event: ChangeEvent<HTMLSelectElement>) => void;
};

export function CountrySelect({ value, disabled = false, onChange }: CountrySelectProps) {
  return (
    <div className="wandrly-auth__field">
      <label htmlFor="signup-country">{AUTH_COPY.signup.countryLabel}</label>
      <div className="wandrly-auth__control wandrly-auth__select-control">
        <span aria-hidden="true" className="wandrly-auth__flag">
          {COUNTRIES.find((country) => country.code === value)?.flag ?? "🌍"}
        </span>
        <select disabled={disabled} id="signup-country" name="country" onChange={onChange} value={value}>
          <option value="">{AUTH_COPY.common.selectCountry}</option>
          {COUNTRIES.map((country) => (
            <option key={country.code} value={country.code}>
              {country.flag} {country.name}
            </option>
          ))}
        </select>
        <Icon className="wandrly-auth__select-chevron" name="chevron" />
      </div>
    </div>
  );
}
