"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { saveParent } from "@/lib/auth";

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Please enter a valid email.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (!/^\d{6}$/.test(pin)) {
      setError("PIN must be exactly 6 digits.");
      return;
    }
    saveParent(email, pin);
    router.push("/child-setup");
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-secondary px-6 py-12">
      <div className="w-full max-w-sm flex flex-col gap-6">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center">
            <span className="text-secondary text-2xl font-bold">K</span>
          </div>
          <h1 className="text-2xl font-bold text-primary">Create your account</h1>
          <p className="text-sm text-foreground/60">Set up your parent account to get started</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 rounded-xl"
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-12 rounded-xl"
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="pin">Parent PIN (6 digits)</Label>
            <Input
              id="pin"
              type="text"
              inputMode="numeric"
              maxLength={6}
              placeholder="e.g. 482913"
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 6))}
              className="h-12 rounded-xl tracking-widest"
              required
            />
            <p className="text-xs text-foreground/50">
              Used to access Settings — keep this private from your child
            </p>
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <Button type="submit" size="lg" className="w-full h-12 rounded-xl mt-2">
            Sign Up
          </Button>
        </form>

        <p className="text-sm text-center text-foreground/60">
          Already have an account?{" "}
          <Link href="/login" className="text-primary font-medium underline">
            Log in
          </Link>
        </p>
      </div>
    </main>
  );
}