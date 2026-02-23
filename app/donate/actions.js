"use server";

import { getServerSession } from "@/lib/auth";

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export async function recordStripeDonation(sessionId) {
  if (!sessionId || typeof sessionId !== "string") return null;
  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) return null;
  try {
    const { connectDB } = await import("@/lib/db");
    const { Donation } = await import("@/models/Donation");
    const { User } = await import("@/models/User");
    const Stripe = (await import("stripe")).default;
    const stripe = new Stripe(secret);
    const session = await stripe.checkout.sessions.retrieve(sessionId, { expand: ["line_items"] });
    if (!session || session.payment_status !== "paid") return null;
    await connectDB();
    const existing = await Donation.findOne({ stripeSessionId: sessionId });
    if (existing) return existing;

    const amount = session.amount_total ? session.amount_total / 100 : 0;
    const email = session.customer_email || session.customer_details?.email || null;
    let userId = null;
    if (email) {
      const user = await User.findOne({ email: email.toLowerCase() });
      if (user) userId = user._id;
    }

    const donation = await Donation.create({
      amount,
      currency: (session.currency || "usd").toUpperCase(),
      paymentMethod: "online",
      status: "completed",
      stripeSessionId: sessionId,
      userId,
      donorEmail: email,
      donorName: session.customer_details?.name || null,
      campaignId: session.metadata?.campaignId || null,
    });
    return donation;
  } catch (e) {
    console.error("recordStripeDonation error:", e);
    return null;
  }
}

export async function createDonationCheckoutSession(formData) {
  const session = await getServerSession();
  if (session?.user?.role === "admin") {
    return { success: false, error: "Admins cannot make donations. You can view the site but cannot donate." };
  }

  const amountStr = formData.get("amount")?.toString()?.trim();
  const campaignId = formData.get("campaignId")?.toString()?.trim() || null;
  const cancelUrl = formData.get("cancelUrl")?.toString()?.trim() || `${baseUrl}/donate`;

  const amount = amountStr ? parseFloat(amountStr) : 0;
  if (!Number.isFinite(amount) || amount < 1) {
    return { success: false, error: "Please enter a valid donation amount (minimum $1)." };
  }

  const amountCents = Math.round(amount * 100);
  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) {
    console.error("STRIPE_SECRET_KEY is not set.");
    return { success: false, error: "Payment is not configured. Please try again later." };
  }

  try {
    const Stripe = (await import("stripe")).default;
    const stripe = new Stripe(secret);

    const successUrl = new URL("/donate/thank-you", baseUrl);
    successUrl.searchParams.set("session_id", "{CHECKOUT_SESSION_ID}");
    if (campaignId) successUrl.searchParams.set("campaign", campaignId);
    successUrl.searchParams.set("amount", amount.toFixed(2));

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: amountCents,
            product_data: {
              name: campaignId ? `Donation (Campaign)` : "Donation",
              description: "Thank you for supporting Khidmateinsaniyat.",
              images: [],
            },
          },
        },
      ],
      success_url: successUrl.toString(),
      cancel_url: cancelUrl,
      metadata: campaignId ? { campaignId } : {},
    });

    if (!session.url) {
      return { success: false, error: "Could not create checkout session. Please try again." };
    }
    return { success: true, url: session.url };
  } catch (err) {
    console.error("Stripe checkout error:", err);
    return { success: false, error: "Something went wrong. Please try again." };
  }
}
