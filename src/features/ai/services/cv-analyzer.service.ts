import { parseCvText } from "@/features/ai/utils";

export type CvAnalysisResult = {
  name?: string;
  email?: string;
  phone?: string;
  skills: string[];
};

export function analyzeCvText(text: string): CvAnalysisResult {
  return parseCvText(text);
}
