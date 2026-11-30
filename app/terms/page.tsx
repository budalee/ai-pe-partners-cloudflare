import type { Metadata } from 'next'
import { SimplePage } from '@/components/simple-page'

export const metadata: Metadata = {
  title: 'Terms of Use — AI PE Partners',
  description: 'The terms that apply when you use the AI PE Partners website.',
  alternates: { canonical: '/terms' },
}

export default function TermsPage() {
  return (
    <SimplePage title="Terms of Use">
      <p>Last updated: November 29, 2026.</p>
      <p>
        These terms apply when you use aipepartners.com, the website of AI PE Partners (“we”). By using the site, you agree to them.
      </p>

      <h2>Information only</h2>
      <p>The content on this site is general information about AI PE Partners and its planned strategy. It is provided for information only.</p>

      <h2>No offer or solicitation</h2>
      <p>
        Nothing on this site is an offer to sell, or a solicitation of an offer to buy, any security or interest in any fund. Any
        offering would be made only through confidential offering documents, to eligible investors, and only where the law allows.
        Registering interest creates no commitment by you or by us.
      </p>

      <h2>No investment, legal or tax advice</h2>
      <p>
        Nothing on this site is investment, legal, tax or accounting advice, or a recommendation to make any investment. Speak with
        your own advisers before making any investment decision.
      </p>

      <h2>Forward-looking statements</h2>
      <p>
        Some content describes plans, goals or expectations. These statements are based on current views, involve risks and
        uncertainties, and may not prove accurate. Actual results may differ materially.
      </p>

      <h2>No reliance and no warranty</h2>
      <p>
        We try to keep the content accurate, but we do not promise that it is complete, accurate or up to date, and it may change
        without notice. The site is provided “as is”, without warranties of any kind. Do not rely on it to make any decision.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The content, names and logos on this site belong to AI PE Partners or its licensors. You may view and print pages for your own
        reference. Do not copy, change or republish them without our written permission.
      </p>

      <h2>Links to other sites</h2>
      <p>Links to other websites are provided for convenience. We do not control those sites and are not responsible for their content.</p>

      <h2>Changes to these terms</h2>
      <p>We may update these terms. We will post any change on this page with a new date.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to{' '}
        <a href="mailto:aipepartners@gmail.com?subject=Terms%20of%20Use">aipepartners@gmail.com</a>.
      </p>
    </SimplePage>
  )
}
