"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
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
    <section className="section">
      <div className="wrap">
        <h1>Admin login</h1>
        <form className="form" onSubmit={login}>
          <div className="field"><label htmlFor="email">Email</label><input id="email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
          <div className="field"><label htmlFor="password">Password</label><input id="password" type="password" autoComplete="current-password" minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} required /></div>
          {error && <p className="err">{error}</p>}
          <button className="btn" disabled={busy}>{busy ? "Signing in..." : "Sign in"}</button>
        </form>
      </div>
    </section>
  );
}
