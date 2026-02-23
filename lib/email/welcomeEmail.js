const FROM_EMAIL = process.env.CONTACT_EMAIL_FROM || "onboarding@resend.dev";
const FROM_NAME = process.env.CONTACT_EMAIL_FROM_NAME || "Khidmateinsaniyat";

function getWelcomeHtml(name) {
  const displayName = name || "there";
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to Khidmateinsaniyat</title>
</head>
<body style="margin:0; font-family: system-ui, -apple-system, sans-serif; background: #F3F5F7; padding: 24px;">
  <div style="max-width: 560px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
    <div style="background: #FF553E; padding: 32px 24px; text-align: center;">
      <h1 style="margin: 0; color: #ffffff; font-size: 24px; font-weight: 700;">Khidmateinsaniyat</h1>
      <p style="margin: 8px 0 0; color: rgba(255,255,255,0.9); font-size: 14px;">Together we rise, protect futures, share hope</p>
    </div>
    <div style="padding: 32px 24px;">
      <h2 style="margin: 0 0 16px; color: #000000; font-size: 20px; font-weight: 700;">Welcome, ${displayName}!</h2>
      <p style="margin: 0 0 16px; color: #666666; font-size: 16px; line-height: 1.6;">
        Thank you for creating an account with Khidmateinsaniyat. We're glad to have you with us.
      </p>
      <p style="margin: 0 0 24px; color: #666666; font-size: 16px; line-height: 1.6;">
        Your support helps us provide education, health care, and hope to children and families in need. You can now sign in anytime to donate, track your impact, and stay updated.
      </p>
      <a href="${process.env.NEXT_PUBLIC_APP_URL || "https://khidmateinsaniyat.org"}/donate" style="display: inline-block; background: #FF553E; color: #ffffff; text-decoration: none; font-weight: 700; padding: 14px 28px; border-radius: 9999px; font-size: 16px;">Donate Now</a>
      <p style="margin: 24px 0 0; color: #999; font-size: 14px;">
        If you have any questions, reply to this email or visit our <a href="${process.env.NEXT_PUBLIC_APP_URL || "https://khidmateinsaniyat.org"}/contact" style="color: #FF553E;">contact page</a>.
      </p>
    </div>
    <div style="padding: 16px 24px; background: #FDF4F1; border-top: 1px solid #E5E7EB;">
      <p style="margin: 0; color: #666; font-size: 12px;">© ${new Date().getFullYear()} Khidmateinsaniyat. All rights reserved.</p>
    </div>
  </div>
</body>
</html>
`;
}

export async function sendWelcomeEmail(toEmail, name) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("RESEND_API_KEY not set; welcome email skipped.");
    return;
  }
  const { Resend } = await import("resend");
  const resend = new Resend(apiKey);
  const from = FROM_NAME ? `${FROM_NAME} <${FROM_EMAIL}>` : FROM_EMAIL;
  const { error } = await resend.emails.send({
    from,
    to: toEmail,
    subject: "Welcome to Khidmateinsaniyat",
    html: getWelcomeHtml(name),
  });
  if (error) console.error("Welcome email error:", error);
}
