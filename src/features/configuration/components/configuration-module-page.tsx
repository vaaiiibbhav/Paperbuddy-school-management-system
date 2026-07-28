"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowDownAZ, ArrowUpAZ, Eye, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/states/empty-state";
import { ErrorState } from "@/components/states/error-state";
import { Loader } from "@/components/states/loader";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { UserRole } from "@/types/auth";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  bulkConfigurationAction,
  createConfigurationRecord,
  deleteConfigurationRecord,
  listConfigurationRecords,
  updateConfigurationRecord,
} from "../api";
import { useConfigurationUiStore } from "../store";
import type { ConfigurationListQuery, ConfigurationModuleDefinition } from "../types";
import { canManageConfiguration } from "../types";
import { ConfigurationFormDialog } from "./configuration-form-dialog";
import { ConfigurationStatusBadge } from "./status-badge";
import { configurationNavigation } from "../schemas";

interface ConfigurationModulePageProps {
  module: ConfigurationModuleDefinition;
  role: UserRole;
}

function formatLabel(value: string) {
  return value.replace(/([A-Z])/g, " $1").replace(/^./, (letter) => letter.toUpperCase());
}

function formatValue(value: unknown) {
  if (value === null || value === undefined || value === "") return "-";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  return String(value);
}

export function ConfigurationModulePage({ module, role }: ConfigurationModulePageProps) {
  const canWrite = canManageConfiguration(role);
  const pathname = usePathname();
  const queryClient = useQueryClient();
  const [query, setQuery] = useState<ConfigurationListQuery>({
    page: 1,
    pageSize: 10,
    search: "",
    status: "all",
    sortBy: module.listColumns[0],
    sortOrder: "asc",
  });
  const {
    createOpen,
    editRecord,
    viewRecord,
    deleteRecord,
    selectedIds,
    setCreateOpen,
    setEditRecord,
    setViewRecord,
    setDeleteRecord,
    toggleSelectedId,
    clearSelection,
  } = useConfigurationUiStore();

  const queryKey = useMemo(() => ["configuration", module.key, query], [module.key, query]);
  const recordsQuery = useQuery({
    queryKey,
    queryFn: () => listConfigurationRecords(module, query),
  });

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["configuration", module.key] });

  const createMutation = useMutation({
    mutationFn: (values: Record<string, unknown>) => createConfigurationRecord(module, values),
    onSuccess: () => {
      toast.success(`${module.title} created.`);
      setCreateOpen(false);
      invalidate();
    },
    onError: (error) => toast.error(error instanceof Error ? error.message : "Create failed."),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, values }: { id: string; values: Record<string, unknown> }) =>
      updateConfigurationRecord(module, id, values),
    onSuccess: () => {
      toast.success(`${module.title} updated.`);
      setEditRecord(null);
      invalidate();
    },
    onError: (error) => toast.error(error instanceof Error ? error.message : "Update failed."),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteConfigurationRecord(module, id),
    onSuccess: () => {
      toast.success(`${module.title} deleted.`);
      setDeleteRecord(null);
      invalidate();
    },
    onError: (error) => toast.error(error instanceof Error ? error.message : "Delete failed."),
  });

  const bulkMutation = useMutation({
    mutationFn: (action: string) => bulkConfigurationAction(module, selectedIds, action),
    onSuccess: () => {
      toast.success("Bulk action completed.");
      clearSelection();
      invalidate();
    },
    onError: (error) => toast.error(error instanceof Error ? error.message : "Bulk action failed."),
  });

  const records = recordsQuery.data?.data ?? [];
  const pagination = recordsQuery.data?.pagination;

  return (
    <div className="space-y-5">
      <Breadcrumbs items={[{ label: "Configuration", href: "/configuration" }, { label: module.title }]} />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-normal">{module.title}</h1>
          <p className="max-w-3xl text-sm text-muted-foreground">{module.description}</p>
        </div>
        {canWrite ? (
          <Button onClick={() => setCreateOpen(true)} type="button">
            <Plus />
            Create
          </Button>
        ) : null}
      </div>

      <nav className="flex gap-2 overflow-x-auto border-b pb-2">
        {configurationNavigation.map((item) => (
          <Button
            asChild
            key={item.key}
            size="sm"
            variant={pathname === item.href ? "default" : "ghost"}
          >
            <Link href={item.href}>{item.title}</Link>
          </Button>
        ))}
      </nav>

      <Card className="rounded-lg">
        <CardContent className="space-y-4">
          <div className="grid gap-3 md:grid-cols-[1fr_180px_180px_120px]">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                className="pl-8"
                placeholder={`Search ${module.title.toLowerCase()}`}
                value={query.search}
                onChange={(event) => setQuery((current) => ({ ...current, search: event.target.value, page: 1 }))}
              />
            </div>
            <select
              className="h-8 rounded-lg border border-input bg-background px-2.5 text-sm"
              value={query.status}
              onChange={(event) => setQuery((current) => ({ ...current, status: event.target.value, page: 1 }))}
            >
              <option value="all">All statuses</option>
              <option value="draft">Draft</option>
              <option value="scheduled">Scheduled</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="completed">Completed</option>
              <option value="archived">Archived</option>
              <option value="disabled">Disabled</option>
            </select>
            <select
              className="h-8 rounded-lg border border-input bg-background px-2.5 text-sm"
              value={query.sortBy}
              onChange={(event) => setQuery((current) => ({ ...current, sortBy: event.target.value }))}
            >
              {module.listColumns.map((column) => (
                <option key={column} value={column}>
                  Sort by {formatLabel(column)}
                </option>
              ))}
            </select>
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                setQuery((current) => ({ ...current, sortOrder: current.sortOrder === "asc" ? "desc" : "asc" }))
              }
            >
              {query.sortOrder === "asc" ? <ArrowDownAZ /> : <ArrowUpAZ />}
              {query.sortOrder}
            </Button>
          </div>

          {canWrite && selectedIds.length && module.bulkActions?.length ? (
            <div className="flex flex-wrap items-center gap-2 rounded-lg border bg-muted/40 p-2">
              <span className="text-sm text-muted-foreground">{selectedIds.length} selected</span>
              {module.bulkActions.map((action) => (
                <Button
                  disabled={bulkMutation.isPending}
                  key={action.value}
                  onClick={() => bulkMutation.mutate(action.value)}
                  size="sm"
                  type="button"
                  variant="outline"
                >
                  {action.label}
                </Button>
              ))}
              <Button onClick={clearSelection} size="sm" type="button" variant="ghost">
                Clear
              </Button>
            </div>
          ) : null}

          {recordsQuery.isLoading ? <Loader className="min-h-48" /> : null}
          {recordsQuery.isError ? (
            <ErrorState
              action={{ label: "Retry", onClick: () => recordsQuery.refetch() }}
              description={recordsQuery.error instanceof Error ? recordsQuery.error.message : "Unable to load records."}
              title="Could not load configuration"
            />
          ) : null}
          {!recordsQuery.isLoading && !recordsQuery.isError && !records.length ? (
            <EmptyState title={`No ${module.title.toLowerCase()} found`} description="Create a record or adjust filters." />
          ) : null}
          {records.length ? (
            <Table>
              <TableHeader>
                <TableRow>
                  {canWrite ? <TableHead className="w-10">Select</TableHead> : null}
                  {module.listColumns.map((column) => (
                    <TableHead key={column}>{formatLabel(column)}</TableHead>
                  ))}
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {records.map((record) => (
                  <TableRow key={record.id}>
                    {canWrite ? (
                      <TableCell>
                        <input
                          aria-label={`Select ${record.id}`}
                          checked={selectedIds.includes(record.id)}
                          className="size-4"
                          onChange={() => toggleSelectedId(record.id)}
                          type="checkbox"
                        />
                      </TableCell>
                    ) : null}
                    {module.listColumns.map((column) => (
                      <TableCell key={column}>{formatValue(record[column])}</TableCell>
                    ))}
                    <TableCell>
                      <ConfigurationStatusBadge status={record.status} />
                    </TableCell>
                    <TableCell>
                      <div className="flex justify-end gap-1">
                        <Button onClick={() => setViewRecord(record)} size="icon-sm" type="button" variant="ghost">
                          <Eye />
                        </Button>
                        {canWrite ? (
                          <>
                            <Button onClick={() => setEditRecord(record)} size="icon-sm" type="button" variant="ghost">
                              <Pencil />
                            </Button>
                            <Button
                              onClick={() => setDeleteRecord(record)}
                              size="icon-sm"
                              type="button"
                              variant="ghost"
                            >
                              <Trash2 />
                            </Button>
                          </>
                        ) : null}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : null}

          {pagination ? (
            <div className="flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
              <span>
                Page {pagination.page} of {pagination.totalPages} · {pagination.totalRecords} records
              </span>
              <div className="flex gap-2">
                <Button
                  disabled={query.page <= 1}
                  onClick={() => setQuery((current) => ({ ...current, page: current.page - 1 }))}
                  size="sm"
                  type="button"
                  variant="outline"
                >
                  Previous
                </Button>
                <Button
                  disabled={query.page >= pagination.totalPages}
                  onClick={() => setQuery((current) => ({ ...current, page: current.page + 1 }))}
                  size="sm"
                  type="button"
                  variant="outline"
                >
                  Next
                </Button>
              </div>
            </div>
          ) : null}
        </CardContent>
      </Card>

      <ConfigurationFormDialog
        module={module}
        open={createOpen}
        onOpenChange={setCreateOpen}
        isPending={createMutation.isPending}
        onSubmit={(values) => createMutation.mutate(values)}
      />
      <ConfigurationFormDialog
        module={module}
        open={Boolean(editRecord)}
        record={editRecord}
        onOpenChange={(open) => !open && setEditRecord(null)}
        isPending={updateMutation.isPending}
        onSubmit={(values) => editRecord && updateMutation.mutate({ id: editRecord.id, values })}
      />

      <Dialog open={Boolean(viewRecord)} onOpenChange={(open) => !open && setViewRecord(null)}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>{module.title} Details</DialogTitle>
            <DialogDescription>Current values returned by the Configuration API.</DialogDescription>
          </DialogHeader>
          <dl className="grid gap-3 sm:grid-cols-2">
            {viewRecord
              ? module.fields.map((field) => (
                  <div className="rounded-lg border p-3" key={field.name}>
                    <dt className="text-xs text-muted-foreground">{field.label}</dt>
                    <dd className="mt-1 text-sm font-medium">{formatValue(viewRecord[field.name])}</dd>
                  </div>
                ))
              : null}
          </dl>
        </DialogContent>
      </Dialog>

      <AlertDialog open={Boolean(deleteRecord)} onOpenChange={(open) => !open && setDeleteRecord(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete configuration?</AlertDialogTitle>
            <AlertDialogDescription>
              This request will be sent to the backend, where configuration lifecycle and audit rules are enforced.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => deleteRecord && deleteMutation.mutate(deleteRecord.id)}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
