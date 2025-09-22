import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";

export async function POST(req: NextRequest) {
  try {
    const { items } = await req.json();

    const line_items = items.map((it: any) => ({
      price_data: {
        currency: "eur",
        product_data: {
          name: it.nom,
          images: it.imageUrl ? [it.imageUrl] : undefined,
        },
        unit_amount: Math.round(it.unitAmount * 100),
      },
      quantity: it.quantity,
    }));

    const origin = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items,
      success_url: `${origin}/success`,
      cancel_url: `${origin}/cancel`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
