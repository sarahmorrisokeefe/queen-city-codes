"use server";

import { Resend } from "resend";
import { z } from "zod";

const reasons = {
  general: "General question",
  updates: "Tell me when the next meetup is set",
  speaking: "I want to give a talk",
  hosting: "I can host a meetup",
  sponsoring: "I'd like to sponsor",
} as const;

const schema = z.object({
  name: z.string().trim().min(1, "Please add your name.").max(100),
  email: z.email("That email doesn't look right.").max(200),
  reason: z.enum(Object.keys(reasons) as [keyof typeof reasons]),
  message: z.string().trim().max(5000),
}).superRefine((data, ctx) => {
  // A "keep me posted" note doesn't need a message; everything else does.
  if (data.reason !== "updates" && data.message.length < 10) {
    ctx.addIssue({
      code: "custom",
      path: ["message"],
      message: "A little more detail, please (10+ characters).",
    });
  }
});

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<keyof z.infer<typeof schema>, string>>;
  values?: Record<string, string>;
};

export async function sendContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: real people never see or fill this field.
  if (formData.get("company")) {
    return { status: "success" };
  }

  const values = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    reason: String(formData.get("reason") ?? "general"),
    message: String(formData.get("message") ?? ""),
  };
  const parsed = schema.safeParse(values);

  if (!parsed.success) {
    const fieldErrors: ContactState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof typeof fieldErrors;
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { status: "error", message: "Please fix the fields below.", fieldErrors, values };
  }

  const { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL || !CONTACT_TO_EMAIL) {
    console.error("Contact form is missing RESEND_API_KEY, CONTACT_FROM_EMAIL, or CONTACT_TO_EMAIL");
    return { status: "error", message: "The contact form isn't set up yet. Try again soon.", values };
  }

  const { name, email, reason, message } = parsed.data;
  const resend = new Resend(RESEND_API_KEY);

  const { error } = await resend.emails.send({
    from: CONTACT_FROM_EMAIL,
    to: CONTACT_TO_EMAIL.split(",").map((s) => s.trim()),
    replyTo: email,
    subject: `[Queen City Codes] ${reasons[reason]} from ${name}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Reason: ${reasons[reason]}`,
      "",
      message || "(no message)",
    ].join("\n"),
  });

  if (error) {
    console.error("Resend error", error);
    return { status: "error", message: "Something went wrong sending that. Please try again.", values };
  }

  return { status: "success", message: "Thanks! We got your message and will be in touch." };
}
