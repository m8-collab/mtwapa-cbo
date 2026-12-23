"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import AdminAuthShell from "@/components/AdminAuthShell";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  async function login(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const supabase = createClient();
      const { data, error: loginError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (loginError || !data.user) throw new Error("Invalid credentials.");

      const { data: profile, error: profileError } = await supabase
        .from("admin_profiles")
        .select("id")
        .eq("id", data.user.id)
        .maybeSingle();
      if (profileError || !profile) {
        await supabase.auth.signOut();
        throw new Error("This account does not have admin access.");
      }

      router.replace("/admin");
      router.refresh();
    } catch (loginException) {
      setError(loginException instanceof Error ? loginException.message : "Sign-in failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <AdminAuthShell
      eyebrow="Administrator access"
      title="Welcome back"
      description="Sign in to manage Mtwapa Premier CBO website content."
    >
      <form className="auth-form" onSubmit={login}>
        <div className="auth-field">
          <label htmlFor="email">Email address</label>
          <input id="email" type="email" autoComplete="username" placeholder="admin@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="auth-field">
          <label htmlFor="password">Password</label>
          <div className="auth-password">
            <input id="password" type={showPassword ? "text" : "password"} autoComplete="current-password" minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? "Hide" : "Show"}</button>
          </div>
        </div>
        <div className="auth-form-options">
          <label><input type="checkbox" /> Keep me signed in</label>
          <Link href="/auth/signup">Need an account?</Link>
        </div>
        {error && <p className="err" role="alert">{error}</p>}
        <button className="auth-submit" disabled={busy}>{busy ? "Signing in..." : "Sign in"} <span aria-hidden="true">→</span></button>
        <p className="auth-switch">Don&apos;t have an administrator account? <Link href="/auth/signup">Create account</Link></p>
      </form>
    </AdminAuthShell>
  );
}
