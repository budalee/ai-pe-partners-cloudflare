import type { Metadata } from 'next'
import { SimplePage } from '@/components/simple-page'
import { SubscriptionStatus } from '@/components/subscription-status'

export const metadata: Metadata = { title: 'Subscription — AI PE Partners', robots: { index: false } }

export default function SubscribedPage() {
  return (
    <SimplePage title="Email updates">
      <SubscriptionStatus mode="confirm" />
    </SimplePage>
  )
}
