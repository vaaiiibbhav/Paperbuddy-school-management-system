"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function InstallmentPlanManagement() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Installment Plans</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">Installment plan configuration will be available here.</p>
        <Button className="mt-4" type="button">Create Installment Plan</Button>
      </CardContent>
    </Card>
  );
}