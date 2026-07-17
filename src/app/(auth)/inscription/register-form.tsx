"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import {
  registerSchema,
  type RegisterInput,
  ROLES,
} from "@/lib/validators/auth";
import { ROLE_LABELS } from "@/lib/auth/roles";
import { Input, Label, FieldError } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ROLE_HINTS: Record<(typeof ROLES)[number], string> = {
  JEUNE: "Chercher un emploi, un stage, une formation",
  ENTREPRISE: "Recruter et publier des offres",
  ENTREPRENEUR: "Présenter mon projet, lever des fonds",
  INVESTISSEUR: "Financer des startups",
  MENTOR: "Accompagner des jeunes",
};

export function RegisterForm() {
  const router = useRouter();
  const params = useSearchParams();
  const defaultRole = (ROLES as readonly string[]).includes(
    params.get("role") ?? "",
  )
    ? (params.get("role") as (typeof ROLES)[number])
    : "JEUNE";

  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: defaultRole },
  });

  const role = watch("role");
  const isOrg = role === "ENTREPRISE" || role === "INVESTISSEUR";

  async function onSubmit(values: RegisterInput) {
    setServerError(null);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setServerError(data.error ?? "Une erreur est survenue.");
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {serverError && (
        <div className="rounded-[var(--radius)] bg-red-50 px-4 py-3 text-sm text-red-700">
          {serverError}
        </div>
      )}

      <div>
        <Label>Je suis…</Label>
        <div className="grid gap-2 sm:grid-cols-2">
          {ROLES.map((r) => (
            <button
              type="button"
              key={r}
              onClick={() => setValue("role", r, { shouldValidate: true })}
              className={cn(
                "rounded-[var(--radius)] border p-3 text-left transition-colors",
                role === r
                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                  : "border-border hover:bg-muted",
              )}
            >
              <span className="block text-sm font-semibold">
                {ROLE_LABELS[r]}
              </span>
              <span className="block text-xs text-muted-foreground">
                {ROLE_HINTS[r]}
              </span>
            </button>
          ))}
        </div>
        <FieldError>{errors.role?.message}</FieldError>
      </div>

      {isOrg ? (
        <div>
          <Label htmlFor="organizationName">
            {role === "ENTREPRISE" ? "Nom de l'entreprise" : "Nom / organisation"}
          </Label>
          <Input id="organizationName" {...register("organizationName")} />
          <FieldError>{errors.organizationName?.message}</FieldError>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="firstName">Prénom</Label>
            <Input id="firstName" {...register("firstName")} />
            <FieldError>{errors.firstName?.message}</FieldError>
          </div>
          <div>
            <Label htmlFor="lastName">Nom</Label>
            <Input id="lastName" {...register("lastName")} />
            <FieldError>{errors.lastName?.message}</FieldError>
          </div>
        </div>
      )}

      <div>
        <Label htmlFor="email">Adresse e-mail</Label>
        <Input id="email" type="email" autoComplete="email" {...register("email")} />
        <FieldError>{errors.email?.message}</FieldError>
      </div>

      <div>
        <Label htmlFor="password">Mot de passe</Label>
        <Input
          id="password"
          type="password"
          autoComplete="new-password"
          {...register("password")}
        />
        <FieldError>{errors.password?.message}</FieldError>
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
        Créer mon compte
      </Button>
    </form>
  );
}
