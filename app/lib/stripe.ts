/**
 * Server-side Stripe helpers.
 * Import only in server functions — never in client-side code.
 */
import Stripe from 'stripe'

export function createStripeClient(): Stripe {
  const secretKey = process.env['STRIPE_SECRET_KEY']
  if (!secretKey) throw new Error('Missing STRIPE_SECRET_KEY. Check your .env file.')
  return new Stripe(secretKey, { apiVersion: '2025-01-27.acacia' })
}

export function getStripePublishableKey(): string {
  const key = process.env['VITE_STRIPE_PUBLISHABLE_KEY']
  if (!key) throw new Error('Missing VITE_STRIPE_PUBLISHABLE_KEY. Check your .env file.')
  return key
}
