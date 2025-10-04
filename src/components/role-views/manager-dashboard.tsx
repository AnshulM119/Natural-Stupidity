import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ThumbsUp, ThumbsDown, CircleAlert, CircleCheck, CircleX } from "lucide-react";

const expenses = [
  { id: 'EXP001', employee: 'John Doe', amount: 150.75, description: 'Client dinner at The Grand', status: 'Pending' },
  { id: 'EXP002', employee: 'Jane Smith', amount: 45.00, description: 'Software subscription', status: 'Pending' },
  { id: 'EXP003', employee: 'Peter Jones', amount: 89.99, description: 'Team building activity', status: 'Approved' },
  { id: 'EXP004', employee: 'Mary Williams', amount: 250.00, description: 'Flight to conference', status: 'Rejected' },
];

const StatusBadge = ({ status }: { status: string }) => {
  switch (status) {
    case 'Approved':
      return <Badge variant="default" className="bg-green-600/80 hover:bg-green-600"><CircleCheck className="mr-1 h-3 w-3" />Approved</Badge>;
    case 'Rejected':
      return <Badge variant="destructive"><CircleX className="mr-1 h-3 w-3" />Rejected</Badge>;
    case 'Pending':
      return <Badge variant="secondary"><CircleAlert className="mr-1 h-3 w-3" />Pending</Badge>;
    default:
      return <Badge>{status}</Badge>;
  }
}

export default function ManagerDashboard() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Expense Approvals</CardTitle>
        <CardDescription>Review and approve or reject expense reports from your team.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="border rounded-md">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Employee</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {expenses.map((expense) => (
                <TableRow key={expense.id}>
                  <TableCell className="font-medium">{expense.id}</TableCell>
                  <TableCell>{expense.employee}</TableCell>
                  <TableCell className="text-muted-foreground">{expense.description}</TableCell>
                  <TableCell className="text-center"><StatusBadge status={expense.status} /></TableCell>
                  <TableCell className="text-right font-mono">${expense.amount.toFixed(2)}</TableCell>
                  <TableCell className="text-center">
                    {expense.status === 'Pending' && (
                      <div className="flex justify-center gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-green-500">
                          <ThumbsUp className="h-4 w-4" />
                          <span className="sr-only">Approve</span>
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-red-500">
                          <ThumbsDown className="h-4 w-4" />
                          <span className="sr-only">Reject</span>
                        </Button>
                      </div>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
