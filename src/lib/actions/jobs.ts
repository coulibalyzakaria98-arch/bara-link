"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { ApplicationStatus } from "@prisma/client";
import { db } from "@/lib/db";
import { requireRole, requireUser } from "@/lib/auth/current-user";
import { jobSchema, CONTRACT_TYPES } from "@/lib/validators/job";
import { APPLICATION_LABELS } from "@/lib/labels";

type ActionState = { error?: string } | undefined;

function parseIntOrUndef(v: FormDataEntryValue | null): number | undefined {
  if (v == null || v === "") return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? Math.trunc(n) : undefined;
}

/** ENTREPRISE : publie une nouvelle offre. */
export async function publishJob(formData: FormData): Promise<void> {
  const user = await requireRole(["ENTREPRISE"]);
  if (!user.company) {
    redirect("/dashboard/offres/nouvelle");
  }

  const skills = String(formData.get("skills") ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const parsed = jobSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    sector: formData.get("sector") || undefined,
    location: formData.get("location") || undefined,
    contractType: formData.get("contractType"),
    remote: formData.get("remote") === "on",
    salaryMin: parseIntOrUndef(formData.get("salaryMin")),
    salaryMax: parseIntOrUndef(formData.get("salaryMax")),
    skills,
  });

  if (!parsed.success) {
    redirect("/dashboard/offres/nouvelle");
  }

  await db.job.create({
    data: { ...parsed.data, companyId: user.company.id },
  });

  revalidatePath("/dashboard/offres");
  revalidatePath("/emplois");
  redirect("/dashboard/offres");
}

/** JEUNE : postule à une offre. */
export async function applyToJob(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireRole(["JEUNE"]);
  const jobId = String(formData.get("jobId") ?? "");
  const coverLetter = String(formData.get("coverLetter") ?? "").trim() || null;

  const job = await db.job.findUnique({
    where: { id: jobId },
    include: { company: true },
  });
  if (!job || job.status !== "PUBLIEE") {
    return { error: "Cette offre n'est plus disponible." };
  }

  const existing = await db.application.findUnique({
    where: { jobId_applicantId: { jobId, applicantId: user.id } },
  });
  if (existing) return { error: "Vous avez déjà postulé à cette offre." };

  await db.application.create({
    data: {
      jobId,
      applicantId: user.id,
      coverLetter,
      cvUrl: user.youth?.cvUrl ?? null,
    },
  });

  // Notifie l'entreprise.
  await db.notification.create({
    data: {
      userId: job.company.userId,
      type: "CANDIDATURE",
      title: "Nouvelle candidature",
      body: `Une candidature a été reçue pour « ${job.title} ».`,
      link: `/dashboard/offres/${job.id}/candidatures`,
    },
  });

  revalidatePath("/dashboard/candidatures");
  revalidatePath(`/emplois/${jobId}`);
  redirect("/dashboard/candidatures");
}

/** ENTREPRISE : met à jour le statut d'une candidature. */
export async function updateApplicationStatus(
  applicationId: string,
  status: ApplicationStatus,
): Promise<ActionState> {
  const user = await requireRole(["ENTREPRISE"]);

  const application = await db.application.findUnique({
    where: { id: applicationId },
    include: { job: { include: { company: true } } },
  });
  if (!application || application.job.company.userId !== user.id) {
    return { error: "Candidature introuvable." };
  }

  await db.application.update({ where: { id: applicationId }, data: { status } });

  await db.notification.create({
    data: {
      userId: application.applicantId,
      type: "REPONSE_CANDIDATURE",
      title: "Mise à jour de votre candidature",
      body: `« ${application.job.title} » : ${APPLICATION_LABELS[status]}.`,
      link: "/dashboard/candidatures",
    },
  });

  revalidatePath(`/dashboard/offres/${application.jobId}/candidatures`);
}

export async function updateApplicationStatusForm(formData: FormData): Promise<void> {
  const applicationId = String(formData.get("applicationId") ?? "");
  const status = String(formData.get("status") ?? "ENVOYEE") as ApplicationStatus;
  await updateApplicationStatus(applicationId, status);
}

/** Ferme / rouvre une offre (ENTREPRISE). */
export async function toggleJobStatus(jobId: string): Promise<ActionState> {
  const user = await requireRole(["ENTREPRISE"]);
  const job = await db.job.findUnique({
    where: { id: jobId },
    include: { company: true },
  });
  if (!job || job.company.userId !== user.id) {
    return { error: "Offre introuvable." };
  }
  await db.job.update({
    where: { id: jobId },
    data: { status: job.status === "PUBLIEE" ? "FERMEE" : "PUBLIEE" },
  });
  revalidatePath("/dashboard/offres");
  revalidatePath("/emplois");
}

/** JEUNE : sauvegarde / retire une offre des favoris. */
export async function toggleSaveJob(jobId: string): Promise<void> {
  const user = await requireUser();
  const existing = await db.savedJob.findUnique({
    where: { userId_jobId: { userId: user.id, jobId } },
  });
  if (existing) {
    await db.savedJob.delete({ where: { id: existing.id } });
  } else {
    await db.savedJob.create({ data: { userId: user.id, jobId } });
  }
  revalidatePath(`/emplois/${jobId}`);
  revalidatePath("/dashboard/favoris");
}

