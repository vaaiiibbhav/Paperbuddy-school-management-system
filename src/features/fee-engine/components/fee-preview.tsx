"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function FeePreview() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Preview Applicable Fee Configuration</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">Select a student, class, and academic year to preview applicable fees.</p>
      </CardContent>
    </Card>
  );
}