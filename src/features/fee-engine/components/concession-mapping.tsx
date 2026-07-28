"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function ConcessionMapping() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Concession Mapping</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">Concession mapping configuration will be available here.</p>
        <Button className="mt-4" type="button">Create Concession</Button>
      </CardContent>
    </Card>
  );
}