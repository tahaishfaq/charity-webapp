"use server";

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export async function createDonationCheckoutSession(formData) {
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
