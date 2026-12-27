import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DeleteEnquiryButton } from "@/components/admin/DeleteEnquiryButton";
import { EnquiryStatusSelect } from "@/components/admin/EnquiryStatusSelect";
import { getEnquiry } from "@/server/enquiries";
import { requirePageUser } from "@/lib/auth";

export default async function AdminEnquiryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await requirePageUser();
  const { id } = await params;
  const enquiry = await getEnquiry(id);
  if (!enquiry) notFound();

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h1 className="text-h2 text-ink-900">{enquiry.name}</h1>
        <Link
          href="/admin/enquiries"
          className="inline-flex min-h-[44px] shrink-0 items-center text-small font-semibold text-ink-700 underline underline-offset-4"
        >
          Back to enquiries
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lead Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-small text-ink-700">
          <p>
            <strong className="text-ink-900">Phone:</strong>{" "}
            <a href={`tel:${enquiry.phone}`} className="underline underline-offset-4">
              {enquiry.phone}
            </a>{" "}
            ·{" "}
            <a
              href={`https://wa.me/${enquiry.phone.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
            >
              WhatsApp
            </a>
          </p>
          <p>
            <strong className="text-ink-900">Email:</strong>{" "}
            {enquiry.email ? (
              <a href={`mailto:${enquiry.email}`} className="underline underline-offset-4">
                {enquiry.email}
              </a>
            ) : (
              "Not provided"
            )}
          </p>
          <p>
            <strong className="text-ink-900">Service:</strong>{" "}
            {enquiry.service?.name ?? "General"}
          </p>
          <p>
            <strong className="text-ink-900">Budget:</strong>{" "}
            {enquiry.budgetRange ?? "Not specified"}
          </p>
          <p>
            <strong className="text-ink-900">Source page:</strong> {enquiry.sourcePage}
          </p>
          <div className="mt-4 rounded-card bg-ink-50 p-4">
            <strong className="text-ink-900">Message:</strong>
            <p className="mt-1 whitespace-pre-wrap">{enquiry.message}</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Update Status &amp; Notes</CardTitle>
        </CardHeader>
        <CardContent>
          <EnquiryStatusSelect
            enquiryId={enquiry.id}
            initialStatus={enquiry.status}
            initialNotes={enquiry.notes}
          />
        </CardContent>
      </Card>

      {user.role === "OWNER" ? <DeleteEnquiryButton enquiryId={enquiry.id} /> : null}
    </div>
  );
}