import { Outlet, useLocation } from "react-router-dom";
import { AUTH_COPY } from "../constants";
import { Icon } from "./Icon";
import { IllustrationPanel } from "./IllustrationPanel";
import { ThemeToggle } from "./ThemeToggle";

export function AuthLayout() {
  const mode = useLocation().pathname === "/login" ? "login" : "signup";

  return (
    <main className="wandrly-auth">
      <a className="skip-link" href="#auth-content">{AUTH_COPY.skipLink}</a>
      <section className="wandrly-auth__card" aria-label={`${AUTH_COPY.brand} account access`}>
        <div className="wandrly-auth__form-side">
          <header className="wandrly-auth__header">
            <a aria-label={`${AUTH_COPY.brand} home`} className="wandrly-auth__brand" href="/index.html">
              <span className="brand__mark"><Icon name="compass" /></span>
              <span className="brand__name">Wandr<span>ly</span></span>
            </a>
            <div className="wandrly-auth__actions">
              <div className="wandrly-auth__help">
                <span>{AUTH_COPY.helpLabel}</span>
                <a href={`mailto:${AUTH_COPY.supportEmail}`}>{AUTH_COPY.supportLink}</a>
              </div>
              <ThemeToggle />
            </div>
          </header>
          <div className="wandrly-auth__content" id="auth-content">
            <Outlet />
          </div>
          <p className="wandrly-auth__copyright">{AUTH_COPY.copyright}</p>
        </div>
        <IllustrationPanel mode={mode} />
      </section>
    </main>
  );
}
