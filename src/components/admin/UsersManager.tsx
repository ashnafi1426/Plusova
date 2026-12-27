"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, MoreVertical, ShieldCheck, ShieldOff } from "lucide-react";
import { DataTable } from "@/components/admin/DataTable";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/components/ui/toast";
import { describeApiError, type ApiErrorBody } from "@/lib/api-error";
import type { UserRole } from "@/types";

export interface AdminUserRow {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  isActive: boolean;
}

export function UsersManager({ users }: { users: AdminUserRow[] }) {
  const router = useRouter();
  const { toast } = useToast();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("EDITOR");
  const [creating, setCreating] = useState(false);
  const [resetUser, setResetUser] = useState<AdminUserRow | null>(null);
  const [newPassword, setNewPassword] = useState("");

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });
      const json = (await res.json()) as {
        success: boolean;
        error?: ApiErrorBody;
      };
      if (!res.ok || !json.success) {
        toast({
          ...describeApiError(json.error, "Failed to create user"),
          variant: "danger",
        });
        return;
      }
      toast({ title: "User created", variant: "success" });
      setName("");
      setEmail("");
      setPassword("");
      router.refresh();
    } catch {
      toast({ title: "Network error. Your changes are still here, please try again.", variant: "danger" });
    } finally {
      setCreating(false);
    }
  };

  const updateUser = async (
    user: AdminUserRow,
    changes: { isActive?: boolean; password?: string },
    successTitle: string
  ): Promise<boolean> => {
    const res = await fetch(`/api/admin/users/${user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(changes),
    }).catch(() => null);
    if (!res) {
      toast({ title: "Network error. Please try again.", variant: "danger" });
      return false;
    }
    const json = (await res.json()) as {
      success: boolean;
      error?: ApiErrorBody;
    };
    if (!res.ok || !json.success) {
      toast({
        ...describeApiError(json.error, "Could not update user"),
        variant: "danger",
      });
      return false;
    }
    toast({ title: successTitle, variant: "success" });
    router.refresh();
    return true;
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetUser) return;
    if (await updateUser(resetUser, { password: newPassword }, "Password reset")) {
      setResetUser(null);
      setNewPassword("");
    }
  };

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleCreate}
        className="max-w-3xl space-y-4 rounded-card border border-ink-200 bg-white p-6 shadow-soft"
      >
        <h2 className="text-h3 text-ink-900">Invite Team User</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="usr-name">Name *</Label>
            <Input
              id="usr-name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="usr-email">Email *</Label>
            <Input
              id="usr-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="usr-pass">Temporary password *</Label>
            <Input
              id="usr-pass"
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="usr-role">Role</Label>
            <select
              id="usr-role"
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="mt-1.5 h-12 w-full rounded-card border border-ink-200 bg-white px-3 text-body"
            >
              <option value="EDITOR">EDITOR</option>
              <option value="OWNER">OWNER</option>
            </select>
          </div>
        </div>
        <Button type="submit" variant="primary" size="md" disabled={creating}>
          {creating ? "Creating..." : "Create user"}
        </Button>
      </form>

      <DataTable>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((u) => (
              <TableRow key={u.id}>
                <TableCell data-label="Name" className="font-semibold">{u.name}</TableCell>
                <TableCell data-label="Email">{u.email}</TableCell>
                <TableCell data-label="Role">
                  <Badge variant={u.role === "OWNER" ? "gold" : "outline"}>{u.role}</Badge>
                </TableCell>
                <TableCell data-label="Status">
                  <Badge variant={u.isActive ? "success" : "danger"}>
                    {u.isActive ? "Active" : "Inactive"}
                  </Badge>
                </TableCell>
                <TableCell data-label="Action" className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button
                        type="button"
                        aria-label={`Actions for ${u.name}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-ink-600 transition-colors hover:bg-ink-100 hover:text-ink-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                      >
                        <MoreVertical className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48 rounded-2xl p-1.5">
                      <DropdownMenuItem
                        onSelect={() => setResetUser(u)}
                        className="flex items-center gap-2 font-semibold"
                      >
                        <KeyRound className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                        Reset password
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onSelect={() =>
                          void updateUser(u, { isActive: !u.isActive }, "User updated")
                        }
                        className="flex items-center gap-2 font-semibold"
                      >
                        {u.isActive ? (
                          <>
                            <ShieldOff className="h-3.5 w-3.5 text-danger" aria-hidden="true" />
                            <span className="text-danger">Deactivate</span>
                          </>
                        ) : (
                          <>
                            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                            <span className="text-emerald-700">Activate</span>
                          </>
                        )}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </DataTable>

      <Dialog
        open={Boolean(resetUser)}
        onOpenChange={(open) => {
          if (!open) {
            setResetUser(null);
            setNewPassword("");
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reset password</DialogTitle>
            <DialogDescription>
              Choose a new temporary password for {resetUser?.name} and share it with them
              privately.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleReset} className="mt-4 space-y-4">
            <div>
              <Label htmlFor="usr-new-pass">New password</Label>
              <Input
                id="usr-new-pass"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="mt-1.5"
              />
            </div>
            <Button type="submit" variant="primary" size="md">
              Save new password
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

