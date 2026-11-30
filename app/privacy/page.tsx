import type { Metadata } from 'next'
import { SimplePage } from '@/components/simple-page'

export const metadata: Metadata = {
  title: 'Privacy Notice — AI PE Partners',
  description: 'What AI PE Partners collects through this website and how it is used.',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return (
    <SimplePage title="Privacy Notice">
      <p>Last updated: November 29, 2026.</p>
      <p>This notice explains what AI PE Partners (“we”) collects through aipepartners.com and how we use it.</p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Interest registration form:</strong> your name, email address, organization, country, city, investor type,
          whether you identify as an institutional or accredited investor, and any message you write.
        </li>
        <li>
          <strong>Email updates:</strong> your email address and the dates you subscribed, confirmed or unsubscribed.
        </li>
        <li>
          <strong>Abuse prevention:</strong> a shortened one-way hash of the network address a form was sent from. We do not store the
          address itself. When the human check is shown, Cloudflare Turnstile processes technical data about your browser.
        </li>
      </ul>
      <p>The forms on this site do not set advertising cookies.</p>

      <h2>How we use it</h2>
      <ul>
        <li>To reply to your inquiry and keep a record of it.</li>
        <li>To send firm updates, only after you confirm your subscription by email.</li>
        <li>To limit spam and misuse of the forms.</li>
      </ul>
      <p>We do not sell your information.</p>

      <h2>Service providers</h2>
      <p>
        Cloudflare hosts this website and stores form submissions for us. An email delivery provider sends confirmation and update
        emails on our behalf. These providers process the information only to deliver their services to us.
      </p>

      <h2>Your choices</h2>
      <ul>
        <li>Every update email includes an unsubscribe link.</li>
        <li>
          To ask what we hold about you, or to have it corrected or deleted, email{' '}
          <a href="mailto:aipepartners@gmail.com?subject=Privacy%20request">aipepartners@gmail.com</a>.
        </li>
      </ul>

      <h2>Retention</h2>
      <p>
        We keep inquiry records and subscription records while they are needed for the purposes above or as the law requires, and
        delete them on request where the law allows.
      </p>

      <h2>Changes</h2>
      <p>We will post any change to this notice on this page with a new date.</p>
    </SimplePage>
  )
}
