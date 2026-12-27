"use client";

import { useRouter } from "next/navigation";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { useToast } from "@/components/ui/toast";

export function DeleteEnquiryButton({ enquiryId }: { enquiryId: string }) {
  const router = useRouter();
  const { toast } = useToast();

  const handleDelete = async () => {
    const res = await fetch(`/api/admin/enquiries/${enquiryId}`, { method: "DELETE" }).catch(
      () => null
    );
    if (!res?.ok) {
      toast({ title: "Failed to delete enquiry", variant: "danger" });
      return;
    }
    toast({ title: "Enquiry deleted", variant: "success" });
    router.push("/admin/enquiries");
    router.refresh();
  };

  return (
    <ConfirmDialog
      title="Delete enquiry?"
      description="This lead and its notes will be removed permanently."
      triggerLabel="Delete enquiry"
      onConfirm={handleDelete}
    />
  );
}
