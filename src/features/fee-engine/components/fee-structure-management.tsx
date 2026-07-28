"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export function FeeStructureManagement() {
  const [ structures, setStructures ] = useState<Array<{ id: string; name: string; code: string; status: string }>>([]);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [code, setCode] = useState("");

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Fee Structures</CardTitle>
        <Button onClick={() => setShowForm(!showForm)} type="button">
          {showForm ? "Cancel" : "New Structure"}
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {showForm && (
          <form
            className="space-y-4 rounded-lg border p-4"
            onSubmit={async (e) => {
              e.preventDefault();
              const res = await fetch("/api/fee-engine/structures", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, code, status: "draft" }),
              });
              if (res.ok) {
                setShowForm(false);
                setName("");
                setCode("");
              }
            }}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="fs-name">Name</Label>
                <Input id="fs-name" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fs-code">Code</Label>
                <Input id="fs-code" value={code} onChange={(e) => setCode(e.target.value)} required />
              </div>
            </div>
            <Button type="submit">Create Structure</Button>
          </form>
        )}
        {structures.length === 0 ? (
          <p className="text-sm text-muted-foreground">No fee structures defined yet.</p>
        ) : (
          <ul className="space-y-2">
            {structures.map((s) => (
              <li key={s.id} className="flex items-center justify-between rounded-lg border p-3">
                <div>
                  <p className="font-medium">{s.name}</p>
                  <p className="text-sm text-muted-foreground">{s.code}</p>
                </div>
                <span className="text-sm text-muted-foreground">{s.status}</span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}