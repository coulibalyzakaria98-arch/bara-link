import Link from "next/link";
import { MapPin, Building2, Clock } from "lucide-react";
import { Card, CardBody, Badge } from "@/components/ui/card";
import { CONTRACT_LABELS } from "@/lib/labels";
import { formatSalaryRange, timeAgo } from "@/lib/utils";
import type { ContractType } from "@prisma/client";

export type JobCardData = {
  id: string;
  title: string;
  location: string | null;
  sector: string | null;
  contractType: ContractType;
  remote: boolean;
  salaryMin: number | null;
  salaryMax: number | null;
  publishedAt: Date;
  company: { name: string };
};

export function JobCard({ job }: { job: JobCardData }) {
  return (
    <Link href={`/emplois/${job.id}`}>
      <Card className="h-full transition-shadow hover:shadow-md">
        <CardBody>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-semibold leading-snug">{job.title}</h3>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                <Building2 className="h-3.5 w-3.5" /> {job.company.name}
              </p>
            </div>
            <Badge tone="primary">{CONTRACT_LABELS[job.contractType]}</Badge>
          </div>

          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              {job.location ?? "Non précisé"}
              {job.remote && " · Télétravail"}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" /> {timeAgo(job.publishedAt)}
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between">
            {job.sector && <Badge tone="neutral">{job.sector}</Badge>}
            <span className="text-sm font-semibold text-primary">
              {formatSalaryRange(job.salaryMin, job.salaryMax)}
            </span>
          </div>
        </CardBody>
      </Card>
    </Link>
  );
}
