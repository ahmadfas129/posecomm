import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
});

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get('stripe-signature')!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err: any) {
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    
    const { userId, plan } = session.metadata!;
    
    await prisma.subscription.create({
      data: {
        userId: userId,
        plan: plan,
        status: 'active',
        amount: session.amount_total || 0,
      },
    });

    await prisma.payment.create({
      data: {
        userId: userId,
        amount: session.amount_total || 0,
        currency: session.currency || 'usd',
        status: 'succeeded',
        stripePaymentId: session.payment_intent as string,
      },
    });
  }

  return NextResponse.json({ received: true });
}
