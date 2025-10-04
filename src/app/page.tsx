"use client";

import { useAuth, type UserRole } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Rocket, LogOut, UserCog, UserCheck, User } from "lucide-react";

import AdminDashboard from "@/components/role-views/admin-dashboard";
import ManagerDashboard from "@/components/role-views/manager-dashboard";
import EmployeeDashboard from "@/components/role-views/employee-dashboard";

const RoleSpecificDashboard = ({ role }: { role: UserRole }) => {
  switch (role) {
    case "Admin":
      return <AdminDashboard />;
    case "Manager":
      return <ManagerDashboard />;
    case "Employee":
      return <EmployeeDashboard />;
    default:
      return null;
  }
};

const LoginScreen = () => {
  const { login } = useAuth();
  return (
    <Card className="w-full max-w-sm animate-fade-in-up">
      <CardHeader className="text-center">
        <div className="flex justify-center items-center mb-4">
          <Rocket className="h-12 w-12 text-primary" />
        </div>
        <CardTitle className="text-3xl font-bold">ExpensePilot</CardTitle>
        <CardDescription>Your adventure in expense management begins here.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button className="w-full" onClick={() => login("Admin")}>
          <UserCog className="mr-2 h-4 w-4" /> Login as Admin
        </Button>
        <Button className="w-full" variant="secondary" onClick={() => login("Manager")}>
          <UserCheck className="mr-2 h-4 w-4" /> Login as Manager
        </Button>
        <Button className="w-full" variant="secondary" onClick={() => login("Employee")}>
          <User className="mr-2 h-4 w-4" /> Login as Employee
        </Button>
      </CardContent>
    </Card>
  );
};

export default function Home() {
  const { user, logout } = useAuth();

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
                Welcome, <span className="font-semibold text-foreground">{user.name}</span>!
              </span>
              <Button variant="outline" onClick={logout}>
                <LogOut className="mr-2 h-4 w-4" /> Logout
              </Button>
            </div>
          </header>
          <RoleSpecificDashboard role={user.role} />
        </div>
      ) : (
        <LoginScreen />
      )}
    </main>
  );
}
