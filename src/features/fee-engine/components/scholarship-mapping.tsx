"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function ScholarshipMapping() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Scholarship Mapping</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">Scholarship mapping configuration will be available here.</p>
        <Button className="mt-4" type="button">Create Scholarship</Button>
      </CardContent>
    </Card>
  );
}