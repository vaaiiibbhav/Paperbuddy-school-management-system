"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function FeePlanManagement() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Fee Plans</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">Installment plan management will be available here.</p>
        <Button className="mt-4" type="button">Create Plan</Button>
      </CardContent>
    </Card>
  );
}