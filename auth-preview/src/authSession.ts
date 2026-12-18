const SESSION_KEY = "wandrly-session";

export type AuthSession = {
  email: string;
  name: string;
  createdAt: string;
};

export function getAuthSession(): AuthSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw) as AuthSession;
    if (!session.email || !session.name) return null;
    return session;
  } catch {
    return null;
  }
}

export function createAuthSession(email: string, name?: string): AuthSession {
  const session: AuthSession = {
    email: email.trim(),
    name: name?.trim() || email.split("@")[0] || "Traveller",
    createdAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    // The local preview can still proceed even when browser storage is disabled.
  }
  return session;
}

export function clearAuthSession(): void {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore storage errors while completing the local sign-out flow.
  }
}
