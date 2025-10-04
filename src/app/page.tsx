"use client";

import { useUser, useAuth as useFirebaseAuth } from "@/firebase";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Rocket, LogOut } from "lucide-react";

import AdminDashboard from "@/components/role-views/admin-dashboard";
import ManagerDashboard from "@/components/role-views/manager-dashboard";
import EmployeeDashboard from "@/components/role-views/employee-dashboard";
import { AuthForm } from "@/components/auth/auth-form";
import { useState } from "react";

const RoleSpecificDashboard = () => {
  // In a real app, you'd get the user's role from their profile in Firestore.
  // For now, we'll just show the employee dashboard as a default.
  return <EmployeeDashboard />;
};

const AuthScreen = () => {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <div className="w-full max-w-sm">
      <div className="flex justify-center items-center mb-4">
        <Rocket className="h-12 w-12 text-primary" />
      </div>
      <h1 className="text-3xl font-bold text-center mb-2">ExpensePilot</h1>
      <p className="text-center text-muted-foreground mb-6">Your adventure in expense management begins here.</p>
      
      {showLogin ? <AuthForm /> : <AuthForm isSignUp />}

      <div className="text-center mt-4">
        <Button variant="link" onClick={() => setShowLogin(!showLogin)}>
          {showLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
        </Button>
      </div>
    </div>
  );
};


export default function Home() {
  const { user, isUserLoading } = useUser();
  const auth = useFirebaseAuth();

  const handleLogout = () => {
    auth.signOut();
  }

  if (isUserLoading) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
        <Rocket className="h-12 w-12 text-primary animate-pulse" />
      </main>
    )
  }

  return (
    <main className={`flex min-h-screen flex-col items-center bg-background ${user ? 'p-4 sm:p-8 md:p-12' : 'justify-center p-4'}`}>
      {user ? (
        <div className="w-full max-w-7xl">
          <header className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-3">
              <Rocket className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">ExpensePilot</h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">
                Welcome, <span className="font-semibold text-foreground">{user.email}</span>!
              </span>
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" /> Logout
              </Button>
            </div>
          </header>
          <RoleSpecificDashboard />
        </div>
      ) : (
        <AuthScreen />
      )}
    </main>
  );
}
