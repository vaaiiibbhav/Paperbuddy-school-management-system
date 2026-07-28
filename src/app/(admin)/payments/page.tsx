import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function PaymentsPage() {
  const [activeTab, setActiveTab] = useState("list");
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(false);

  const statusColors: Record<string, string> = {
    draft: "secondary",
    initiated: "secondary",
    pending: "secondary",
    authorized: "secondary",
    captured: "default",
    allocated: "default",
    completed: "default",
    failed: "destructive",
    cancelled: "outline",
    expired: "outline",
    partially_refunded: "secondary",
    refunded: "secondary",
    disputed: "destructive",
  };

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Payment Engine</h1>
      </div>

      <div className="flex gap-2 border-b">
        <Button variant={activeTab === "list" ? "default" : "ghost"} onClick={() => setActiveTab("list")}>
          Payment List
        </Button>
        <Button variant={activeTab === "receive" ? "default" : "ghost"} onClick={() => setActiveTab("receive")}>
          Receive Payment
        </Button>
        <Button variant={activeTab === "refunds" ? "default" : "ghost"} onClick={() => setActiveTab("refunds")}>
          Refunds
        </Button>
        <Button variant={activeTab === "outstanding" ? "default" : "ghost"} onClick={() => setActiveTab("outstanding")}>
          Outstanding
        </Button>
      </div>

      {activeTab === "list" && (
        <Card>
          <CardHeader>
            <CardTitle>Payments</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Reference</TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments.map((p: any) => (
                  <TableRow key={p.id}>
                    <TableCell>{p.payment_reference}</TableCell>
                    <TableCell>{p.student_name}</TableCell>
                    <TableCell>{p.amount}</TableCell>
                    <TableCell>{p.payment_method_id?.slice(0, 8)}</TableCell>
                    <TableCell><Badge variant={statusColors[p.status] as any}>{p.status}</Badge></TableCell>
                    <TableCell>{p.payment_date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {activeTab === "receive" && (
        <Card>
          <CardHeader>
            <CardTitle>Receive Payment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="student_id">Student ID</Label>
                <Input id="student_id" placeholder="Enter student ID" />
              </div>
              <div>
                <Label htmlFor="amount">Amount</Label>
                <Input id="amount" type="number" placeholder="0.00" />
              </div>
              <div>
                <Label htmlFor="payment_method">Payment Method</Label>
                <select id="payment_method" className="h-8 w-full rounded-lg border border-input bg-background px-2 text-sm">
                  <option value="">Select method</option>
                  <option value="cash">Cash</option>
                  <option value="upi">UPI</option>
                  <option value="card">Credit Card</option>
                  <option value="bank_transfer">Bank Transfer</option>
                  <option value="cheque">Cheque</option>
                </select>
              </div>
              <div>
                <Label htmlFor="invoice_id">Invoice (Optional)</Label>
                <Input id="invoice_id" placeholder="Select invoice" />
              </div>
            </div>
            <Button onClick={() => { /* handle create payment */ }}>Create Payment</Button>
          </CardContent>
        </Card>
      )}

      {activeTab === "refunds" && (
        <Card>
          <CardHeader><CardTitle>Refund Management</CardTitle></CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Refund management interface coming soon.</p>
          </CardContent>
        </Card>
      )}

      {activeTab === "outstanding" && (
        <Card>
          <CardHeader><CardTitle>Outstanding Balances</CardTitle></CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Outstanding balance view coming soon.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}