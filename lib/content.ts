// Central content source. Copy is derived from the AI PE Partners
// "Institutional CRE Evergreen Fund" source material. Wording rules for this file:
// state targets as targets, never as guarantees; name a third party only after a
// signed engagement; add no figure that the owner has not supplied.

export const site = {
  name: 'AI PE Partners',
  wordmark: 'AI PE PARTNERS',
  fund: 'Institutional CRE Evergreen Fund',
}

export const nav = [
  { label: 'Strategy', href: '#strategy' },
  { label: 'Operating Model', href: '#operating-model' },
  { label: 'Capital Structure', href: '#capital-structure' },
  { label: 'Governance & Risk', href: '#governance' },
  { label: 'Investment Thesis', href: '#thesis' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  eyebrow: 'AI PE PARTNERS',
  titleLines: ['Institutional CRE.', 'Built for Permanent Capital.'],
  supporting:
    'Data-driven acquisition, a permanent-hold strategy, and a capital-preservation focus for institutional investors.',
  ctaPrimary: { label: 'Explore Our Strategy', href: '#strategy' },
  ctaSecondary: { label: 'Investor Inquiry', href: '#contact' },
}

export const problem = {
  index: '01',
  title: 'Why Institutional Capital Demands a Better Model',
  intro:
    'Traditional private equity real estate is structurally misaligned with the duration and preservation mandates of long-term institutional capital.',
  arguments: [
    {
      heading: 'Duration Mismatch in Traditional PE',
      body: 'Conventional private equity real estate operates on finite fund lives and forced exit timelines. Long-duration institutional capital is compelled into premature dispositions and reinvestment risk that work against permanent-capital objectives.',
    },
    {
      heading: 'Structural Inefficiency Compresses Yields',
      body: 'Layered fees, transactional churn, and sponsor overhead erode net yields. Structural inefficiency, rather than asset quality, can be the primary drag on returns for institutional allocators.',
    },
  ],
}

export const strategy = {
  index: '02',
  eyebrow: 'Strategy',
  title: ['Data-Driven Acquisition &', 'Permanent Hold Strategy'],
  summary:
    'AI identifies opportunities, data evaluates durability, and investment discipline determines acquisition.',
  stages: [
    {
      index: '01',
      title: 'Proprietary AI Agentic Platform',
      body: 'A proprietary AI agentic platform continuously screens the commercial real estate market to identify assets with durable, defensible characteristics.',
    },
    {
      index: '02',
      title: 'Deep-Data Predictive Modeling',
      body: 'Deep-data predictive modeling evaluates the long-term durability of cash flows, tenancy, and location to distinguish structural advantage from cyclical noise.',
    },
    {
      index: '03',
      title: 'Selective Acquisition Discipline',
      body: 'Selective acquisition discipline governs capital deployment. Investment decisions are made deliberately, prioritizing permanence over transaction volume.',
    },
  ],
}

export const operating = {
  index: '03',
  eyebrow: 'Operating Model',
  title: ['Operational Excellence:', '24/7 Autonomous Value Chain'],
  summary:
    'AI-driven automation serves as operating infrastructure, designed to reduce operational friction and sponsor overhead across the value chain.',
  pillars: [
    {
      title: 'Autonomous Operations',
      body: 'Core operational functions run continuously through autonomous systems, reducing manual intervention and operational drag.',
    },
    {
      title: '15-Minute Response Target',
      body: 'A 15-minute response target for operational requests sets the service standard across the operating chain.',
    },
    {
      title: 'Structural Cost Reduction',
      body: 'Automation is designed to reduce recurring operating costs and sponsor overhead, supporting net cash flow to investors.',
    },
  ],
  chain: [
    'Property',
    'Lease Administration',
    'Tenant Compliance',
    'Vendor Procurement',
    'Lender Coordination',
    'Investor Economics',
  ],
}

export const capital = {
  index: '04',
  eyebrow: 'Capital Preservation',
  title: ['Capital Preservation', 'Through Conservative Leverage'],
  metrics: [
    {
      value: 15,
      prefix: '$',
      suffix: 'M',
      label: 'Seed Portfolio',
      body: 'A $15M seed portfolio anchors the strategy with disciplined, conservatively financed assets.',
    },
    {
      value: 55,
      valueEnd: 60,
      suffix: '%',
      label: 'Conservative LTV',
      body: 'A target loan-to-value of 55–60% keeps leverage conservative at the asset level.',
    },
    {
      value: 40,
      valueEnd: 45,
      suffix: '%',
      label: 'Equity Cushion',
      body: 'The corresponding 40–45% equity position is intended as a cushion against declines in asset value.',
    },
  ],
}

export const structure = {
  index: '05',
  eyebrow: 'Capital Structure',
  title: ['Tax-Efficient', 'Permanent Hold Structure'],
  diagram: ['Asset', 'DownREIT Structure', 'Permanent Fund', 'Long-Term Institutional Holder'],
  advantages: [
    {
      title: 'DownREIT with Vertical-Slice Guarantees',
      body: 'A DownREIT structure with vertical-slice guarantees aligns interests across the capital stack while preserving permanent ownership.',
    },
    {
      title: 'Proportional Economic Risk Alignment',
      body: 'Economic risk is aligned proportionally, ensuring incentives correspond to genuine exposure across stakeholders.',
    },
    {
      title: 'Institutional Tax Efficiency',
      body: 'The structure is designed for institutional tax efficiency, supporting tax-deferred compounding over long holding horizons.',
    },
  ],
  note: 'This content is informational and does not constitute tax or legal advice.',
}

export const governance = {
  index: '06',
  eyebrow: 'Governance',
  title: ['Institutional-Grade Governance &', 'Valuation Integrity'],
  levels: [
    {
      level: 'LEVEL 01',
      title: 'Rule 2a-5 Valuation Framework',
      body: 'Valuation practices are designed to follow the fair-value framework of SEC Rule 2a-5, providing a disciplined basis for fair-value determination.',
    },
    {
      level: 'LEVEL 02',
      title: 'Independent Replication Trails',
      body: 'Independent replication trails provide verifiable, reproducible valuation documentation, to be supported by an independent fund administrator and valuation agent.',
    },
    {
      level: 'LEVEL 03',
      title: 'Fiduciary Architecture',
      body: 'A fiduciary architecture governs oversight, ensuring accountability and alignment with institutional standards.',
    },
  ],
}

export const risk = {
  index: '07',
  eyebrow: 'Risk Management',
  title: ['Risk Mitigation:', 'Human Judgment & Data Security'],
  statement:
    'AI assists and automates operations, but material investment decisions remain under human fiduciary control.',
  layers: ['AI System', 'Human Review', 'Fiduciary Sign-Off'],
  pillars: [
    {
      title: 'Human-in-the-Loop Controls',
      body: 'Human-in-the-loop controls ensure that material decisions are reviewed and approved by qualified professionals, not delegated to automation.',
    },
    {
      title: 'Strict Data Isolation',
      body: 'Strict data isolation safeguards sensitive information across systems, maintaining the integrity of institutional data.',
    },
    {
      title: 'Comprehensive Risk Framework',
      body: 'A comprehensive risk framework governs operational, financial, and data risk across the platform.',
    },
  ],
}

export const vendor = {
  index: '08',
  eyebrow: 'Cost Discipline',
  title: ['Vendor Excellence &', 'Structural Cost Discipline'],
  pillars: [
    {
      title: 'Competitive RFP Discipline',
      body: 'Every vendor relationship is subject to competitive RFP discipline, ensuring pricing and quality are continuously tested against the market.',
    },
    {
      title: '100-Point Quantitative Rubric',
      body: 'Vendors are evaluated against a 100-point quantitative rubric, replacing subjective selection with a structured, repeatable standard.',
    },
    {
      title: 'Competitive Rate Lock-In',
      body: 'Disciplined procurement seeks competitive rates and, where available, locks them in over the holding period.',
    },
  ],
  // Add a firm name here only after a signed engagement. The section is hidden while this list is empty.
  partners: [] as string[],
  partnersNote:
    'Institutional-grade partners referenced in the fund materials. No endorsement is implied beyond the source.',
}

export const thesis = {
  index: '09',
  eyebrow: 'Investment Thesis',
  title: ['The Institutional', 'Investment Thesis'],
  pillars: [
    {
      index: '01',
      key: 'Select',
      title: 'Selective Acquisition',
      body: 'A data-driven platform identifies assets with durable competitive advantages.',
    },
    {
      index: '02',
      key: 'Operate',
      title: 'Operational Automation',
      body: 'Automation and vendor cost discipline are designed to reduce sponsor overhead and support net cash flow.',
    },
    {
      index: '03',
      key: 'Compound',
      title: 'Compounding Over Time',
      body: 'A structure designed to support tax-deferred compounding across institutional holding horizons.',
    },
  ],
}

export const finalCta = {
  title: ['Built for Capital', 'That Thinks in Decades.'],
  supporting:
    'Data-driven acquisition, permanent ownership, and institutional capital preservation — engineered for allocators measuring returns across generations.',
  ctaPrimary: { label: 'aipepartners@gmail.com', href: 'mailto:aipepartners@gmail.com?subject=Investor%20Inquiry' },
  ctaSecondary: { label: 'Explore the Strategy', href: '#strategy' },
}

export const footer = {
  columns: [
    {
      heading: 'Firm',
      links: nav.map((n) => ({ label: n.label, href: n.href })),
    },
  ],
  disclosure:
    'This website is for informational purposes only and does not constitute an offer to sell or a solicitation of an offer to buy any security, nor tax or legal advice. Any offering will be made only through confidential offering documents to eligible investors. Targets and forward-looking statements are not guarantees, and all investments involve risk, including loss of principal. Investor inquiries: aipepartners@gmail.com.',
}
