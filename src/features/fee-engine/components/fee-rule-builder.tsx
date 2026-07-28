"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

export function FeeRuleBuilder() {
  const [rules, setRules] = useState<Array<{ id: string; name: string; code: string; rule_type: string; status: string }>>([]);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [ruleType, setRuleType] = useState("applicability");

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Fee Rule Builder</CardTitle>
        <Button onClick={() => setShowForm(!showForm)} type="button">
          {showForm ? "Cancel" : "New Rule"}
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {showForm && (
          <form
            className="space-y-4 rounded-lg border p-4"
            onSubmit={async (e) => {
              e.preventDefault();
              await fetch("/api/fee-engine/rules", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, code, rule_type: ruleType, status: "draft" }),
              });
              setShowForm(false);
              setName("");
              setCode("");
            }}
          >
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="fr-name">Name</Label>
                <Input id="fr-name" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fr-code">Code</Label>
                <Input id="fr-code" value={code} onChange={(e) => setCode(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fr-type">Rule Type</Label>
                <select id="fr-type" value={ruleType} onChange={(e) => setRuleType(e.target.value)} className="h-8 w-full rounded-lg border border-input bg-background px-2 text-sm">
                  <option value="applicability">Applicability</option>
                  <option value="discount">Discount</option>
                  <option value="concession">Concession</option>
                  <option value="scholarship">Scholarship</option>
                  <option value="tax">Tax</option>
                  <option value="penalty">Penalty</option>
                  <option value="priority">Priority</option>
                </select>
              </div>
            </div>
            <Button type="submit">Create Rule</Button>
          </form>
        )}
        {rules.length === 0 ? (
          <p className="text-sm text-muted-foreground">No rules defined yet.</p>
        ) : (
          <ul className="space-y-2">
            {rules.map((r) => (
              <li key={r.id} className="flex items-center justify-between rounded-lg border p-3">
                <div>
                  <p className="font-medium">{r.name}</p>
                  <p className="text-sm text-muted-foreground">{r.code} — {r.rule_type}</p>
                </div>
                <span className="text-sm text-muted-foreground">{r.status}</span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}