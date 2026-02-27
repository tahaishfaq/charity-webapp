const FROM_EMAIL = process.env.CONTACT_EMAIL_FROM || "onboarding@resend.dev";
const FROM_NAME = process.env.CONTACT_EMAIL_FROM_NAME || "Khidmateinsaniyat";

function getOtpHtml(otp) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Email verification code</title>
</head>
<body style="margin:0; font-family: system-ui, -apple-system, sans-serif; background: #F3F5F7; padding: 24px;">
  <div style="max-width: 560px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
    <div style="background: #FF553E; padding: 32px 24px; text-align: center;">
      <h1 style="margin: 0; color: #ffffff; font-size: 24px; font-weight: 700;">Khidmateinsaniyat</h1>
      <p style="margin: 8px 0 0; color: rgba(255,255,255,0.9); font-size: 14px;">Email verification</p>
    </div>
    <div style="padding: 32px 24px;">
      <h2 style="margin: 0 0 16px; color: #000000; font-size: 20px; font-weight: 700;">Your verification code</h2>
      <p style="margin: 0 0 24px; color: #666666; font-size: 16px; line-height: 1.6;">
        Use the code below to verify your email address. It expires in 10 minutes.
      </p>
      <p style="margin: 0 0 24px; font-size: 28px; font-weight: 700; letter-spacing: 0.2em; color: #101828;">${otp}</p>
      <p style="margin: 0; color: #999; font-size: 14px;">
        If you didn't request this code, you can safely ignore this email.
      </p>
    </div>
    <div style="padding: 16px 24px; background: #FDF4F1; border-top: 1px solid #E5E7EB;">
      <p style="margin: 0; color: #666; font-size: 12px;">© ${new Date().getFullYear()} Khidmateinsaniyat.</p>
    </div>
  </div>
</body>
</html>
`;
}

export async function sendVerificationOtpEmail(toEmail, otp) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("RESEND_API_KEY not set; OTP email skipped.");
    return { error: "Email service is not configured." };
  }
  const { Resend } = await import("resend");
  const resend = new Resend(apiKey);
  const from = FROM_NAME ? `${FROM_NAME} <${FROM_EMAIL}>` : FROM_EMAIL;
  const { error } = await resend.emails.send({
    from,
    to: toEmail,
    subject: "Your email verification code – Khidmateinsaniyat",
    html: getOtpHtml(otp),
  });
  if (error) {
    console.error("OTP email error:", error);
    return { error: "Failed to send verification email. Please try again." };
  }
  return {};
}
