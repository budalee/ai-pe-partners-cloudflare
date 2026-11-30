import type { Metadata } from 'next'
import { SimplePage } from '@/components/simple-page'
import { SubscriptionStatus } from '@/components/subscription-status'

export const metadata: Metadata = { title: 'Unsubscribe — AI PE Partners', robots: { index: false } }

export default function UnsubscribePage() {
  return (
    <SimplePage title="Unsubscribe">
      <SubscriptionStatus mode="unsubscribe" />
    </SimplePage>
  )
}
