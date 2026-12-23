"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import AdminAuthShell from "@/components/AdminAuthShell";

export default function AdminSignup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);

  async function signup(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setBusy(true);
    try {
      const supabase = createClient();
      const { data, error: signupError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/login`,
        },
      });
      if (signupError) throw signupError;

      await supabase.auth.signOut();
      setSuccess(data.session
        ? "Your account was created. An existing administrator must approve access before you can sign in."
        : "Check your email to confirm your account. An existing administrator must approve access before you can sign in.");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch (signupException) {
      setError(signupException instanceof Error ? signupException.message : "Account creation failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <AdminAuthShell
      eyebrow="Create administrator account"
      title="Join the team"
      description="Create your sign-in account. Administrator access is granted by an existing approved administrator."
    >
      <form className="auth-form" onSubmit={signup}>
        <div className="auth-field">
          <label htmlFor="signup-email">Email address</label>
          <input id="signup-email" type="email" autoComplete="username" placeholder="admin@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="auth-field">
          <label htmlFor="signup-password">Password</label>
          <div className="auth-password">
            <input id="signup-password" type={showPassword ? "text" : "password"} autoComplete="new-password" minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? "Hide" : "Show"}</button>
          </div>
        </div>
        <div className="auth-field">
          <label htmlFor="confirm-password">Confirm password</label>
          <input id="confirm-password" type={showPassword ? "text" : "password"} autoComplete="new-password" minLength={8} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
        </div>
        {error && <p className="err" role="alert">{error}</p>}
        {success && <p className="auth-success" role="status">{success}</p>}
        <button className="auth-submit" disabled={busy}>{busy ? "Creating account..." : "Create account"} <span aria-hidden="true">→</span></button>
        <p className="auth-switch">Already have an account? <Link href="/auth/login">Sign in</Link></p>
      </form>
    </AdminAuthShell>
  );
}
