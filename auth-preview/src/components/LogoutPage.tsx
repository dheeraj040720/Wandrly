import { useEffect } from "react";
import { Link } from "react-router-dom";
import { clearAuthSession } from "../authSession";
import { Icon } from "./Icon";

export function LogoutPage() {
  useEffect(() => {
    clearAuthSession();
  }, []);

  return (
    <section aria-labelledby="logout-title" className="wandrly-auth__account">
      <span className="brand__mark wandrly-auth__account-mark"><Icon name="compass" /></span>
      <p className="wandrly-auth__eyebrow">Signed out</p>
      <h1 className="wandrly-auth__title" id="logout-title">You’re all checked out.</h1>
      <p className="wandrly-auth__intro">Your local Wandrly preview session has ended. Your travel stories will be right here when you return.</p>
      <Link className="btn btn--primary btn--block wandrly-auth__submit" to="/login">Sign in again</Link>
      <a className="btn btn--outline btn--block" href="/index.html">Back to Wandrly</a>
    </section>
  );
}
