import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { DollarSign } from "lucide-react";

export default function EmployeeDashboard() {
  return (
    <div className="flex justify-center w-full">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>New Expense Report</CardTitle>
          <CardDescription>Fill in the details of your expense to submit for approval.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="expense-title">Title</Label>
            <Input id="expense-title" placeholder="e.g. Client Lunch" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="amount">Amount</Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input id="amount" type="number" placeholder="0.00" className="pl-10" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" placeholder="Describe the expense..." />
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full sm:w-auto ml-auto">Submit for Approval</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
