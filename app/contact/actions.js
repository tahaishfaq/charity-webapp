"use server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateEmail(email) {
  return typeof email === "string" && EMAIL_REGEX.test(email.trim());
}

export async function submitContactForm(formData) {
  const firstName = formData.get("firstName")?.toString()?.trim();
  const lastName = formData.get("lastName")?.toString()?.trim();
  const email = formData.get("email")?.toString()?.trim();
  const phone = formData.get("phone")?.toString()?.trim() || "";
  const company = formData.get("company")?.toString()?.trim() || "";
  const message = formData.get("message")?.toString()?.trim();
  const privacyAgreed = formData.get("privacy") === "on" || formData.get("privacy") === "true";

  if (!firstName?.length) return { success: false, error: "First name is required." };
  if (!lastName?.length) return { success: false, error: "Last name is required." };
  if (!email?.length) return { success: false, error: "Email is required." };
  if (!validateEmail(email)) return { success: false, error: "Please enter a valid email address." };
  if (!message?.length) return { success: false, error: "Message is required." };
  if (!privacyAgreed) return { success: false, error: "Please agree to the Privacy Policy." };

  const toEmail = process.env.CONTACT_EMAIL_TO || "hello@khidmateinsaniyat.org";
  const fromEmail = process.env.CONTACT_EMAIL_FROM || "onboarding@resend.dev";
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.error("RESEND_API_KEY is not set. Contact form submission skipped.");
    return { success: false, error: "Email is not configured. Please try again later or email us directly." };
  }

  try {
    const { Resend } = await import("resend");
    const resend = new Resend(apiKey);

    const { error: sendError } = await resend.emails.send({
      from: process.env.CONTACT_EMAIL_FROM_NAME ? `${process.env.CONTACT_EMAIL_FROM_NAME} <${fromEmail}>` : fromEmail,
      to: toEmail,
      replyTo: email,
      subject: `Contact form: ${firstName} ${lastName}`,
      text: [
        `From: ${firstName} ${lastName} <${email}>`,
        phone ? `Phone: ${phone}` : null,
        company ? `Company: ${company}` : null,
        "",
        message,
      ]
        .filter(Boolean)
        .join("\n"),
    });

    if (sendError) {
      console.error("Resend error:", sendError);
      return { success: false, error: "Failed to send your message. Please try again or email us directly." };
    }

    return { success: true };
  } catch (err) {
    console.error("Contact form send error:", err);
    return { success: false, error: "Something went wrong. Please try again or email us directly." };
  }
}
