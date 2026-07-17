"use client";

import { useActionState } from "react";
import { Loader2, Send } from "lucide-react";
import { applyToJob } from "@/lib/actions/jobs";
import { Textarea, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function ApplyForm({ jobId }: { jobId: string }) {
  const [state, formAction, pending] = useActionState(applyToJob, undefined);

  return (
    <form action={formAction} className="space-y-3">
      <input type="hidden" name="jobId" value={jobId} />
      <div>
        <Label htmlFor="coverLetter">Message / lettre de motivation (optionnel)</Label>
        <Textarea
          id="coverLetter"
          name="coverLetter"
          placeholder="Expliquez en quelques lignes pourquoi ce poste vous correspond…"
          rows={5}
        />
      </div>
      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
      <Button type="submit" disabled={pending} className="w-full sm:w-auto">
        {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        Envoyer ma candidature
      </Button>
    </form>
  );
}
