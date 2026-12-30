"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { ServiceForm } from "@/components/admin/ServiceForm";
import { TestimonialForm } from "@/components/admin/TestimonialForm";
import { TeamForm } from "@/components/admin/TeamForm";

interface AdminCreateModalProps {
  kind: "project" | "service" | "testimonial" | "team";
  buttonLabel: string;
  title: string;
  description: string;
  services?: Array<{ id: string; name: string }>;
}

export function AdminCreateModal({
  kind,
  buttonLabel,
  title,
  description,
  services = [],
}: AdminCreateModalProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        variant="primary"
        size="md"
        onClick={() => setOpen(true)}
        className="h-10 rounded-xl px-4"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        {buttonLabel}
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[88vh] max-w-3xl overflow-y-auto rounded-2xl p-6">
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </DialogHeader>

          <div className="mt-4">
            {kind === "project" ? (
              <ProjectForm services={services} onSuccess={() => setOpen(false)} />
            ) : null}
            {kind === "service" ? (
              <ServiceForm onSuccess={() => setOpen(false)} />
            ) : null}
            {kind === "testimonial" ? (
              <TestimonialForm onSuccess={() => setOpen(false)} />
            ) : null}
            {kind === "team" ? (
              <TeamForm onSuccess={() => setOpen(false)} />
            ) : null}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
