"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function DiscountManagement() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Discounts</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">Discount management will be available here.</p>
        <Button className="mt-4" type="button">Create Discount</Button>
      </CardContent>
    </Card>
  );
}