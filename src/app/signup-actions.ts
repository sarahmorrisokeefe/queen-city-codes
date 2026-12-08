"use server";

import { Resend } from "resend";
import { z } from "zod";

export type SignupState = {
  status: "idle" | "success" | "error";
  message?: string;
  email?: string;
};

const schema = z.object({ email: z.email("That email doesn't look right.").max(200) });

// Adds the visitor to Resend Contacts so we can email them when the next
// meetup is announced. Contact management needs a full-access key, so this
// uses RESEND_CONTACTS_API_KEY when set and falls back to RESEND_API_KEY.
// RESEND_SEGMENT_ID (optional) also files them under a segment, such as
// "Meetup updates", for sending broadcasts.
export async function joinMailingList(
  _prev: SignupState,
  formData: FormData,
): Promise<SignupState> {
  // Honeypot: real people never see or fill this field.
  if (formData.get("website")) return { status: "success" };

  const email = String(formData.get("email") ?? "").trim();
  const parsed = schema.safeParse({ email });
  if (!parsed.success) {
    return { status: "error", message: parsed.error.issues[0]?.message ?? "Please check your email.", email };
  }

  const apiKey = process.env.RESEND_CONTACTS_API_KEY || process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Mailing list signup is missing RESEND_CONTACTS_API_KEY or RESEND_API_KEY");
    return { status: "error", message: "Signups aren't set up yet. Try again soon.", email };
  }

  const segmentId = process.env.RESEND_SEGMENT_ID;
  const resend = new Resend(apiKey);
  const { error } = await resend.contacts.create({
    email: parsed.data.email,
    unsubscribed: false,
    ...(segmentId ? { segments: [{ id: segmentId }] } : {}),
  });

  // Signing up twice is fine: treat "already exists" as success.
  if (error && !/already exists/i.test(error.message ?? "")) {
    console.error("Resend contacts error", error);
    return { status: "error", message: "Something went wrong. Please try again.", email };
  }

  return { status: "success" };
}
