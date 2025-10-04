"use client";

import { AuthForm } from "@/components/auth/auth-form";
import { Button } from "@/components/ui/button";
import { Rocket } from "lucide-react";
import Link from "next/link";

export default function SignInPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm">
        <div className="flex justify-center items-center mb-4">
          <Rocket className="h-12 w-12 text-primary" />
        </div>
        <h1 className="text-3xl font-bold text-center mb-2">ExpensePilot</h1>
        <p className="text-center text-muted-foreground mb-6">
          Welcome back! Sign in to manage your expenses.
        </p>

        <AuthForm />

        <div className="text-center mt-4">
          <Button variant="link" asChild>
            <Link href="/signup">Don't have an account? Sign Up</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
