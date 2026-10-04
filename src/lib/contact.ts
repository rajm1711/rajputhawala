export const budgets = [
  "",
  "Not applicable",
  "Under $1,000",
  "$1,000–$3,000",
  "$3,000–$5,000",
  "$5,000+",
];
export interface Inquiry {
  name: string;
  email: string;
  message: string;
  budget: string;
  inquiryType: string;
}
export function validateInquiry(
  body: unknown,
): { error: string } | { inquiry: Inquiry } {
  if (!body || typeof body !== "object" || Array.isArray(body))
    return { error: "Please provide your contact details and message." };
  const input = body as Record<string, unknown>;
  if (
    typeof input.name !== "string" ||
    input.name.trim().length < 2 ||
    input.name.trim().length > 100 ||
    /[\r\n]/.test(input.name)
  )
    return { error: "Please enter a name between 2 and 100 characters." };
  if (
    typeof input.email !== "string" ||
    input.email.length > 254 ||
    !/^[^\s@<>\"']+@[^\s@<>\"']+\.[^\s@<>\"']+$/.test(input.email)
  )
    return { error: "Please enter a valid email address." };
  if (
    typeof input.message !== "string" ||
    input.message.trim().length < 10 ||
    input.message.length > 5000
  )
    return { error: "Please enter a message between 10 and 5,000 characters." };
  const inquiryType = input.inquiryType ?? "Freelance project";
  if (inquiryType !== "Freelance project" && inquiryType !== "Job opportunity")
    return { error: "Please choose a project inquiry or job opportunity." };
  const budget = input.budget ?? "";
  if (typeof budget !== "string" || !budgets.includes(budget))
    return {
      error: "Please choose a budget from the list, or leave it blank.",
    };
  return {
    inquiry: {
      name: input.name.trim(),
      email: input.email.trim(),
      message: input.message.trim(),
      budget:
        inquiryType === "Job opportunity"
          ? "Not applicable"
          : budget || "Let’s discuss",
      inquiryType,
    },
  };
}
export function escapeHtml(value: string): string {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        character
      ]!,
  );
}
export function inquiryEmail(inquiry: Inquiry) {
  const rows = [
    ["Inquiry", inquiry.inquiryType],
    ["Name", inquiry.name],
    ["Email", inquiry.email],
    ["Budget", inquiry.budget],
  ];
  return {
    subject: `${inquiry.inquiryType} from ${inquiry.name}`,
    text:
      rows.map(([label, value]) => `${label}: ${value}`).join("\n") +
      "\n\n" +
      inquiry.message,
    html: `<div style="font-family:Arial,sans-serif;max-width:640px;color:#242820;line-height:1.6"><h1>New portfolio inquiry</h1>${rows.map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`).join("")}<hr><p style="white-space:pre-wrap">${escapeHtml(inquiry.message)}</p></div>`,
  };
}
