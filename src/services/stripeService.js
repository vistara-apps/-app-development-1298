import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

export const createSubscriptionCheckout = async (planType) => {
  try {
    const stripe = await stripePromise;
    const response = await fetch('/api/create-checkout-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ planType })
    });
    
    const session = await response.json();
    const result = await stripe.redirectToCheckout({ sessionId: session.id });
    
    if (result.error) {
      console.error('Stripe Checkout Error:', result.error);
    }
  } catch (error) {
    console.error('Subscription Checkout Error:', error);
  }
};