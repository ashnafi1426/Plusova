"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { EnquiryStatus } from "@prisma/client";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/toast";

interface EnquiryStatusSelectProps {
  enquiryId: string;
  initialStatus: EnquiryStatus;
  initialNotes: string | null;
}

export function EnquiryStatusSelect({
  enquiryId,
  initialStatus,
  initialNotes,
}: EnquiryStatusSelectProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [status, setStatus] = useState<EnquiryStatus>(initialStatus);
  const [notes, setNotes] = useState(initialNotes ?? "");
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/enquiries/${enquiryId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, notes }),
      });
      if (!res.ok) {
        toast({ title: "Could not save changes", variant: "danger" });
        return;
      }
      toast({ title: "Enquiry updated", variant: "success" });
      router.refresh();
    } catch {
      toast({ title: "Network error. Please try again.", variant: "danger" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="enq-status">Status</Label>
        <Select value={status} onValueChange={(v) => setStatus(v as EnquiryStatus)}>
          <SelectTrigger id="enq-status" className="mt-1.5 max-w-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="NEW">NEW</SelectItem>
            <SelectItem value="CONTACTED">CONTACTED</SelectItem>
            <SelectItem value="WON">WON</SelectItem>
            <SelectItem value="LOST">LOST</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="enq-notes">Internal notes</Label>
        <Textarea
          id="enq-notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add call notes, follow-up date, or proposal details..."
          className="mt-1.5"
        />
      </div>

      <Button type="button" variant="primary" size="md" disabled={saving} onClick={handleSave}>
        {saving ? "Saving..." : "Save enquiry"}
      </Button>
    </div>
  );
}