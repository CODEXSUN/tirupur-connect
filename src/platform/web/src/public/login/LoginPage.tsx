import { Button } from "@codexsun/ui/components/button";
import { Field } from "@codexsun/ui/components/Field";
import { GlobalLoader } from "@codexsun/ui/components/global-loader";
import { Alert, AlertDescription, AlertTitle } from "@codexsun/ui/components/alert";
import { useNavigate } from "@tanstack/react-router";
import { LogIn, TriangleAlert } from "lucide-react";
import { type ChangeEvent, type FormEvent, useEffect, useRef, useState } from "react";
import {
  apiGet,
  clearToken,
  clearSessionExpiredWarning,
  developmentLogin,
  getToken,
  hasSessionExpiredWarning,
  login,
  tokenIsCurrent
} from "../../shared/api/platform-api";
import { applicationEntryPath } from "../../desks/app/app-shell-access";
import { ConnectAuthLayout } from "./ConnectAuthLayout";

export function LoginPage() {
  return <LoginSurface targetPath={applicationEntryPath()} title="Tirupur Connect Login" />;
}

export function AdminLoginPage() {
  return <LoginSurface targetPath="/backoffice" title="Back Office Login" />;
}

export function SuperAdminLoginPage() {
  return <LoginSurface targetPath="/sa" title="Super Admin Login" />;
}

function LoginSurface({ targetPath, title }: { targetPath: string; title: string }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [sessionExpiredWarning] = useState(hasSessionExpiredWarning);
  const [loading, setLoading] = useState(false);
  const [sessionChecked, setSessionChecked] = useState(false);
  const autoLoginStarted = useRef(false);

  useEffect(() => {
    const timeout = window.setTimeout(clearSessionExpiredWarning, 0);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const token = getToken();
    if (!tokenIsCurrent(token)) {
      clearToken();
      setSessionChecked(true);
      return;
    }
    let cancelled = false;
    void apiGet<{ authenticated: boolean; role?: string }>("/auth/session")
      .then((session) => {
        if (cancelled) return;
        if (session.authenticated) {
          void navigate({ replace: true, to: targetPath });
          return;
        }
        clearToken();
        setSessionChecked(true);
      })
      .catch(() => {
        if (cancelled) return;
        clearToken();
        setSessionChecked(true);
      });
    return () => {
      cancelled = true;
    };
  }, [navigate, targetPath]);

  useEffect(() => {
    if (
      !sessionChecked ||
      !import.meta.env.DEV ||
      __DEV_AUTO_LOGIN__ !== "1" ||
      autoLoginStarted.current
    ) {
      return;
    }
    autoLoginStarted.current = true;
    setLoading(true);
    void developmentLogin()
      .then((result) => {
        if (result.success) {
          void navigate({ replace: true, to: targetPath });
        } else setMessage(result.error.message);
      })
      .finally(() => setLoading(false));
  }, [navigate, sessionChecked, targetPath]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    const result = await login({ email, password });
    if (result.success) {
      void navigate({ replace: true, to: targetPath });
    } else setMessage(result.error.message);
    setLoading(false);
  }

  if (!sessionChecked) return <GlobalLoader />;

  const form = (
    <form className="auth-form" onSubmit={submit}>
      {sessionExpiredWarning ? (
        <Alert className="auth-session-warning" variant="destructive">
          <TriangleAlert className="size-4" />
          <AlertTitle>Session expired</AlertTitle>
          <AlertDescription>Your session ended. Sign in again to continue.</AlertDescription>
        </Alert>
      ) : null}
      <Field
        autoComplete="email"
        className="auth-field"
        label="Email"
        name="email"
        disabled={loading}
        onChange={(event: ChangeEvent<HTMLInputElement>) => setEmail(event.target.value)}
        type="email"
        value={email}
      />
      <Field
        autoComplete="current-password"
        className="auth-field"
        label="Password"
        name="password"
        disabled={loading}
        onChange={(event: ChangeEvent<HTMLInputElement>) => setPassword(event.target.value)}
        type="password"
        value={password}
      />
      {message ? <p className="form-error">{message}</p> : null}
      <Button className="auth-submit" disabled={loading} icon={<LogIn size={16} />} type="submit">
        {loading ? "Signing in..." : "Sign in"}
      </Button>
    </form>
  );

  return <ConnectAuthLayout title={title}>{form}</ConnectAuthLayout>;
}
