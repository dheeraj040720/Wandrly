import { Navigate, Link } from "react-router-dom";
import { getAuthSession } from "../authSession";
import { Icon } from "./Icon";

export function AccountPage() {
  const session = getAuthSession();
  if (!session) return <Navigate replace to="/login" />;

  return (
    <section aria-labelledby="account-title" className="wandrly-auth__account">
      <span className="brand__mark wandrly-auth__account-mark"><Icon name="compass" /></span>
      <p className="wandrly-auth__eyebrow">You’re signed in</p>
      <h1 className="wandrly-auth__title" id="account-title">Welcome, {session.name}</h1>
      <p className="wandrly-auth__intro">Your Wandrly preview session is active as <strong>{session.email}</strong>.</p>
      <a className="btn btn--primary btn--block wandrly-auth__submit" href="/index.html">Explore Wandrly</a>
      <Link className="btn btn--outline btn--block" to="/logout">Log out</Link>
      <p className="wandrly-auth__demo">This local preview stores a mock session in this browser only.</p>
    </section>
  );
}
