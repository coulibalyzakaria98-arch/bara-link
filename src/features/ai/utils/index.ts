export function parseCvText(text: string): {
  name?: string;
  email?: string;
  phone?: string;
  skills: string[];
} {
  const emailMatch = text.match(/([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/i);
  const phoneMatch = text.match(/(\+225|225)?[0-9]{8,10}/);
  const skills = Array.from(
    new Set(
      text
        .split(/\n|,|;/)
        .map((item) => item.trim())
        .filter((item) => item.length > 2 && /react|node|sql|docker|kubernetes|python|design|marketing|gestion|anglais|français/i.test(item)),
    ),
  );

  return {
    name: text.split(/\n/)[0]?.trim(),
    email: emailMatch?.[1],
    phone: phoneMatch?.[0],
    skills,
  };
}
