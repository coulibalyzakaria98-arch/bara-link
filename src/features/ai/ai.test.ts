import test from "node:test";
import assert from "node:assert/strict";
import { calculateEmployabilityScore, calculateJobMatch } from "./index";

test("calculateEmployabilityScore rewards strong profiles", () => {
  const score = calculateEmployabilityScore({
    skills: ["React", "Node.js", "SQL"],
    languages: ["Français", "Anglais"],
    certifications: ["AWS"],
    experiences: [{ title: "Dev", company: "Acme" }],
    cvUrl: "https://example.com/cv.pdf",
    educationLevel: "LICENCE",
  });

  assert.ok(score >= 70);
  assert.ok(score <= 100);
});

test("calculateJobMatch returns a high score for strong overlap", () => {
  const score = calculateJobMatch(
    {
      skills: ["React", "Node.js", "MongoDB"],
      location: "Abidjan",
      educationLevel: "LICENCE",
    },
    {
      title: "Développeur Front-end",
      skills: ["React", "Node.js", "TypeScript"],
      location: "Abidjan",
      sector: "Informatique / Numérique",
    },
  );

  assert.ok(score >= 80);
  assert.ok(score <= 100);
});
