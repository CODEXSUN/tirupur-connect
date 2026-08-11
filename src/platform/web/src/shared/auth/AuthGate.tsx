import { GlobalLoader } from "@codexsun/ui/components/global-loader";
import type { ReactElement } from "react";
import { useEffect, useState } from "react";
import {
  apiGet,
  clearToken,
  developmentLogin,
  getToken,
  redirectToLogin,
  redirectToLoginForExpiredSession,
  tokenExpiresAt,
  tokenIsCurrent
} from "../api/platform-api";

export function AuthGate({
  children,
  loginPath = "/login"
}: {
  children: ReactElement;
  loginPath?: "/admin/login" | "/login" | "/sa/login";
}) {
  const [serverValid, setServerValid] = useState<boolean | null>(null);

  useEffect(() => {
    let cancelled = false;
    void establishSession().then((authenticated) => {
      if (!cancelled) setServerValid(authenticated);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (serverValid !== false) return;
    redirectToLogin(loginPath);
  }, [loginPath, serverValid]);

  useEffect(() => {
    const token = getToken();
    const expiresAt = tokenExpiresAt(token);
    if (!expiresAt) return;
    const remaining = expiresAt - Date.now();
    if (remaining <= 0) {
      redirectToLoginForExpiredSession(loginPath);
      return;
    }
    const timeout = window.setTimeout(() => redirectToLoginForExpiredSession(loginPath), remaining);
    return () => window.clearTimeout(timeout);
  }, [loginPath, serverValid]);

  if (serverValid === true) return children;
  return <GlobalLoader />;
}

async function establishSession() {
  if (tokenIsCurrent(getToken())) {
    try {
      const session = await apiGet<{ authenticated: boolean }>("/auth/session");
      if (session.authenticated) return true;
    } catch {}
    clearToken();
  }
  if (!developmentAutoLoginEnabled()) return false;
  const result = await developmentLogin();
  if (!result.success) return false;
  window.location.reload();
  return true;
}

function developmentAutoLoginEnabled() {
  return import.meta.env.DEV && __DEV_AUTO_LOGIN__ === "1";
}
