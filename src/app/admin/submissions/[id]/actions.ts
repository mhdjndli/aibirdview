"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { refundSubmissionPayments } from "@/lib/featured";
import { sendEmail } from "@/lib/email";
import { submitterRejectedEmail } from "@/lib/emails/submission-emails";
import {
  approveSubmissionById,
  notifySubmitterApproved,
} from "@/lib/approve-submission";

async function requireAdmin() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");
}

export async function approveSubmission(submissionId: string, formData: FormData) {
  await requireAdmin();

  const { tool, submission, category } = await approveSubmissionById(submissionId, {
    categorySlug: (formData.get("category") as string) || undefined,
    description: (formData.get("description") as string) || undefined,
    longDescription: (formData.get("longDescription") as string) || undefined,
  });

  // Fire-and-forget; approval must succeed even if email delivery flakes.
  void notifySubmitterApproved({
    toolId: tool.id,
    toolName: tool.name,
    contactName: submission.contactName,
    email: submission.email,
    toolSlug: tool.slug,
  });

  revalidatePath("/admin/submissions");
  revalidatePath("/tools");
  revalidatePath(`/categories/${category.slug}`);
  redirect(`/admin/tools/${tool.slug}/edit?just_approved=1`);
}

export async function rejectSubmission(submissionId: string, formData: FormData) {
  await requireAdmin();
  const reason = (formData.get("reason") as string) || null;
  const sub = await prisma.submission.update({
    where: { id: submissionId },
    data: { status: "REJECTED", rejectReason: reason, reviewedAt: new Date() },
  });

  // A paid same-day review or featured placement we can't list is refunded in full.
  const refunded = await refundSubmissionPayments(sub.id);
  // Every submitter hears back with the reason, paid or not.
  const mail = submitterRejectedEmail({ toolName: sub.name, reason, refunded });
  void sendEmail({
    to: sub.email,
    ...mail,
    tags: [{ name: "type", value: refunded ? "submission_rejected_refunded" : "submission_rejected" }],
  });
  revalidatePath("/admin/submissions");
  redirect("/admin/submissions?status=REJECTED");
}

export async function reopenSubmission(submissionId: string) {
  await requireAdmin();
  await prisma.submission.update({
    where: { id: submissionId },
    data: { status: "PENDING", reviewedAt: null, rejectReason: null },
  });
  revalidatePath("/admin/submissions");
  redirect(`/admin/submissions/${submissionId}`);
}
