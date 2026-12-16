import type { Metadata } from 'next'
import Link from 'next/link'
import { getArticleBySlug, getAlternateLanguages, getRelatedArticles, SITE_URL } from '@/lib/articles'
import NavbarCTAWrapper from '@/components/blog/navbar-cta-wrapper'
import TableOfContents from '@/components/blog/table-of-contents'
import RelatedArticles from '@/components/blog/related-articles'
import Breadcrumbs from '@/components/blog/breadcrumbs'
import FAQSection from '@/components/blog/faq-section'
import InlineCTA from '@/components/blog/inline-cta'
import EndArticleCTA from '@/components/blog/end-article-cta'
import ReadingProgress from '@/components/blog/reading-progress'
import CalloutBox from '@/components/blog/callout-box'

const SLUG = 'google-local-services-ads-for-general-contractors'
const ARTICLE_ID = 'local-services-ads-for-general-contractors'

export async function generateMetadata(): Promise<Metadata> {
  const article = getArticleBySlug('en-US', SLUG)
  if (!article) return {}
  const alternates = getAlternateLanguages(ARTICLE_ID)
  return {
    title: article.seoTitle,
    description: article.metaDescription,
    alternates: {
      canonical: article.canonicalUrl,
      languages: {
        'en-US': alternates['en-US'] ?? article.canonicalUrl,
        'pt-BR': alternates['pt-BR'] ?? '',
        'x-default': alternates['en-US'] ?? article.canonicalUrl,
      },
    },
    openGraph: {
      title: article.seoTitle,
      description: article.metaDescription,
      url: article.canonicalUrl,
      locale: 'en_US',
      alternateLocale: ['pt_BR'],
      type: 'article',
      publishedTime: article.publishedDate,
      modifiedTime: article.updatedDate,
    },
  }
}

const tocItems = [
  { id: 'what-lsa-is', label: 'What Local Services Ads Are Now', level: 2 as const },
  { id: 'migration', label: 'The Move Into Google Ads', level: 2 as const },
  { id: 'stays-the-same', label: 'What stays the same', level: 3 as const },
  { id: 'what-changes', label: 'What changes', level: 3 as const },
  { id: 'verification', label: 'Getting Verified', level: 2 as const },
  { id: 'what-you-pay-for', label: 'What You Pay For (and What You Do Not)', level: 2 as const },
  { id: 'ranking', label: 'How Local Services Ads Rank', level: 2 as const },
  { id: 'responsiveness', label: 'Responsiveness Is Part of the Auction', level: 2 as const },
  { id: 'credits', label: 'Credits Replaced Disputes', level: 2 as const },
  { id: 'service-settings', label: 'Service Areas and Job Types', level: 2 as const },
  { id: 'budget-bidding', label: 'Budget and Bidding After the Migration', level: 2 as const },
  { id: 'crm', label: 'Tracking LSA Leads in Your CRM', level: 2 as const },
  { id: 'fit', label: 'Where LSA Fits for a General Contractor', level: 2 as const },
  { id: 'mistakes', label: 'Common Mistakes', level: 2 as const },
  { id: 'final-answer', label: 'Local Services Ads: Final Answer', level: 2 as const },
  { id: 'faq', label: 'Frequently Asked Questions', level: 2 as const },
]

const breadcrumbs = [
  { label: 'Home', href: '/' },
  { label: 'Blog', href: '/blog' },
  { label: 'Google Local Services Ads for General Contractors' },
]

const linkClass = 'text-[#1565D8] underline underline-offset-2 hover:no-underline'

export default function Page() {
  const article = getArticleBySlug('en-US', SLUG)
  const alternates = getAlternateLanguages(ARTICLE_ID)
  const relatedArticles = getRelatedArticles(ARTICLE_ID, 'en-US')

  if (!article) return null

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.metaDescription,
        url: article.canonicalUrl,
        datePublished: article.publishedDate,
        dateModified: article.updatedDate,
        inLanguage: 'en-US',
        author: { '@type': 'Organization', name: 'Marketing For Contractors', url: SITE_URL },
        publisher: { '@type': 'Organization', name: 'Marketing For Contractors', url: SITE_URL },
        mainEntityOfPage: { '@type': 'WebPage', '@id': article.canonicalUrl },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs
          .filter((b) => b.href)
          .map((b, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: b.label,
            item: b.href?.startsWith('http') ? b.href : `${SITE_URL}${b.href}`,
          }))
          .concat([{
            '@type': 'ListItem',
            position: breadcrumbs.filter((b) => b.href).length + 1,
            name: article.title,
            item: article.canonicalUrl,
          }]),
      },
      ...(article.faq && article.faq.length > 0
        ? [{
            '@type': 'FAQPage',
            mainEntity: article.faq.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          }]
        : []),
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ReadingProgress />
      <NavbarCTAWrapper />

      <main className="bg-white pt-28 pb-20" id="article-body">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Breadcrumbs + hreflang switcher */}
          <div className="flex items-start justify-between mb-8 flex-wrap gap-3">
            <Breadcrumbs items={breadcrumbs} />
            {alternates['pt-BR'] && (
              <Link
                href="/br/blog/google-local-services-ads-para-general-contractors"
                className="text-xs text-[#667085] border border-[#D0D5DD] px-3 py-1.5 hover:border-[#1565D8] hover:text-[#1565D8] transition-colors"
                hrefLang="pt-BR"
              >
                PT · Ver em Português
              </Link>
            )}
          </div>

          {/* Mobile ToC */}
          <div className="lg:hidden mb-8">
            <TableOfContents items={tocItems} variant="mobile" />
          </div>

          <div className="flex gap-12">
            <article className="flex-1 min-w-0">

              {/* Article header */}
              <header className="mb-10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-5 h-px bg-[#1565D8]" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#1565D8]">
                    {article.category}
                  </span>
                  <span className="text-xs text-[#9EA5B3]">·</span>
                  <span className="text-xs text-[#9EA5B3]">{article.readingTime} min read</span>
                </div>
                <h1 className="text-3xl lg:text-4xl font-black text-[#0A0A0A] tracking-tight leading-tight mb-4 text-balance">
                  {article.title}
                </h1>
                <p className="text-lg text-[#667085] leading-relaxed mb-6 max-w-2xl">
                  {article.excerpt}
                </p>
                <div className="flex items-center gap-4 text-xs text-[#9EA5B3] border-t border-[#F4F6F8] pt-4">
                  <span>Published {new Date(article.publishedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  {article.updatedDate !== article.publishedDate && (
                    <span>· Updated {new Date(article.updatedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  )}
                </div>
              </header>

              {/* Introduction */}
              <section className="mb-10 scroll-mt-28">
                <p className="text-[#667085] leading-relaxed mb-4">
                  Local Services Ads sit at the very top of many home service searches: a row of businesses with a name, a star rating, a verification badge, and a button to call or message. For a general contractor, the appeal is simple. You pay when a homeowner actually contacts you, not when someone clicks.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  The comparison with a traditional Search campaign is covered in{' '}
                  <Link href="/blog/google-ads-vs-local-services-ads-for-contractors" className={linkClass}>Google Ads vs Local Services Ads for contractors</Link>. This article is the operating manual for Local Services itself: how verification works, what you are charged for, how the ads rank, what happened to disputes, and what changes now that Google is moving Local Services into the main Google Ads interface.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  For the wider strategy, see the{' '}
                  <Link href="/general-contractor-marketing" className={linkClass}>general contractor marketing strategy guide</Link>. Every mechanic below comes from Google&apos;s Local Services Help and Google Ads Help. Where the old Local Services dashboard and the new Google Ads version work differently, we say which one we mean. Anything that is our judgment rather than documented behavior is labeled.
                </p>
              </section>

              {/* What LSA is */}
              <section id="what-lsa-is" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">What Local Services Ads Are Now</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Local Services Ads are a pay per lead format for local service businesses. According to Google Ads Help, you pay when a potential customer &quot;initiates direct contact through your ad via a phone call, message, or booking,&quot; and &quot;standard clicks on your ad are free.&quot;
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Three traits set it apart from a Search campaign:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li><strong className="text-[#0A0A0A]">No keywords.</strong> You choose service categories, job types, and a service area. Google decides which searches match.</li>
                  <li><strong className="text-[#0A0A0A]">Verification first.</strong> The business passes screening before ads can run, and the badge on the ad reflects that.</li>
                  <li><strong className="text-[#0A0A0A]">Profile quality matters.</strong> Reviews, response time, photos, and completed checks feed the ranking, not just the bid.</li>
                </ul>
                <CalloutBox type="warning" label="Check Availability First">
                  Which categories and locations can run Local Services Ads varies, and Google changes coverage over time. Confirm in your own account that your category and service area are available before planning a budget around it.
                </CalloutBox>
              </section>

              {/* Migration */}
              <section id="migration" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">The Move Into Google Ads</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  The biggest change to Local Services in years is that it no longer lives in its own dashboard. Google Ads Help explains that existing Local Services campaigns are being migrated into Google Ads as Performance Max campaigns with pay per lead goals, in phases:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li><strong className="text-[#0A0A0A]">August 2026:</strong> select home and storefront service advertisers in the United States (the list includes trades such as plumbing, HVAC, electrical, and roofing).</li>
                  <li><strong className="text-[#0A0A0A]">Late 2026:</strong> service area businesses without physical storefronts, and accounts with custom bidding or booking setups.</li>
                  <li><strong className="text-[#0A0A0A]">2027:</strong> non US accounts and all remaining categories not migrated in 2026.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed mb-6">
                  Most general contractors work at the client&apos;s property rather than from a storefront, so many will be in the later waves. Google sends an email 14 days before an account&apos;s migration date and says to allow up to two weeks for the process to fully complete.
                </p>

                <h3 id="stays-the-same" className="text-lg font-bold text-[#0A0A0A] mb-3 scroll-mt-28">What stays the same</h3>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-6">
                  <li>You still &quot;only pay for valid leads (such as phone calls and messages) rather than ad clicks.&quot;</li>
                  <li>Ads continue to show on Google Search and Google Maps &quot;in the same ad positions as before.&quot;</li>
                  <li>The campaign &quot;remains keywordless.&quot;</li>
                  <li>The verification badge transfers to Google Ads automatically.</li>
                </ul>

                <h3 id="what-changes" className="text-lg font-bold text-[#0A0A0A] mb-3 scroll-mt-28">What changes</h3>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li><strong className="text-[#0A0A0A]">Where you manage it:</strong> inside Google Ads, with budgets, bidding, locations, and service types under Settings.</li>
                  <li><strong className="text-[#0A0A0A]">Budgets become daily:</strong> your historical average weekly budget is divided by 7, and monthly spend will not exceed the daily average times 30.4.</li>
                  <li><strong className="text-[#0A0A0A]">Manual bidding goes away:</strong> setting a maximum cost per lead is no longer supported, and separate targets per vertical merge into one campaign level Target CPA.</li>
                  <li><strong className="text-[#0A0A0A]">Manual disputes end:</strong> Google Ads Help states that &quot;manual lead disputes are no longer supported.&quot;</li>
                  <li><strong className="text-[#0A0A0A]">Settings separate from your Business Profile:</strong> service areas, ad schedules, and categories operate independently of your Google Business Profile after migration, while name, address, and hours still sync one way from the profile.</li>
                  <li><strong className="text-[#0A0A0A]">BBB callouts end:</strong> Google suggests selecting at least 6 other callouts instead.</li>
                  <li><strong className="text-[#0A0A0A]">Old reports do not carry over:</strong> download your historical performance reports before the migration. Past leads, messages, and call recordings do transfer.</li>
                </ul>
                <CalloutBox type="tip" label="Before Your Migration Date">
                  Download the old performance reports, write down your current weekly budget and bids per category, and note your service areas and job types. After the move, those settings live in Google Ads and no longer follow changes you make in your Business Profile.
                </CalloutBox>
              </section>

              {/* Verification */}
              <section id="verification" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Getting Verified</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Current Google help pages call the badge &quot;Google Verified&quot; (older material refers to Google Guaranteed). Local Services Help says the screening process &quot;varies by business category and location&quot; and can include background, registration, insurance, and license checks. For a United States contractor, the pieces look like this:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li><strong className="text-[#0A0A0A]">Background checks:</strong> &quot;All owners of the business must complete a criminal background check.&quot; In applicable categories, every worker who performs core services for the customer must also be checked, including subcontractors. Office and clerical staff are exempt, there is no credit check, and Google says businesses are not charged for it.</li>
                  <li><strong className="text-[#0A0A0A]">Business registration:</strong> done with a D-U-N-S number from Dun &amp; Bradstreet. Applying for one can take up to 30 days, so start early.</li>
                  <li><strong className="text-[#0A0A0A]">Insurance:</strong> a certificate of insurance that shows a policy number and is valid for at least 14 days after you submit it. Minimum coverage varies by category and location.</li>
                  <li><strong className="text-[#0A0A0A]">Licenses:</strong> Google checks state licenses against state databases, and businesses must also confirm county and city licenses.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Google also runs a risk based flow in the United States where a business may get the badge quickly and then has 14 days to finish additional verification steps. Missing those re-reviews can mean losing the badge, paused ads, or account suspension. A failed background check means waiting 30 days to reapply, and 180 days after a second denial.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  For accounts that have already migrated, Google Ads Help states that &quot;insurance and license reverification are no longer required.&quot; That removes a recurring chore, but it does not change what your state requires of you as a licensed contractor.
                </p>
              </section>

              {/* What you pay for */}
              <section id="what-you-pay-for" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">What You Pay For (and What You Do Not)</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Google Ads Help lists what counts as a valid, chargeable lead in a pay per lead campaign:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li>An answered call, or a callback where you speak with the customer</li>
                  <li>A missed call during business hours where the caller stays on the line for more than 20 seconds</li>
                  <li>A text message or email</li>
                  <li>A voicemail</li>
                  <li>A booking request (United States and Canada only)</li>
                </ul>
                <p className="text-[#667085] leading-relaxed mb-4">
                  And what is not charged:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li>Spam and duplicate contacts, which are filtered automatically</li>
                  <li>Callers who reach a phone menu and hang up without pressing a key</li>
                  <li>Follow up contacts from the same phone number or email within 15 days of an interaction</li>
                  <li>Missed calls outside your ad schedule or business hours</li>
                </ul>
                <p className="text-[#667085] leading-relaxed">
                  Read the second item on the first list again. A missed call during business hours can still be a paid lead. For a contractor whose phone goes unanswered while the owner is on a job site, that is money spent on a homeowner who may already be calling the next business on the list.
                </p>
              </section>

              {/* Ranking */}
              <section id="ranking" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">How Local Services Ads Rank</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Local Services Help describes the ranking as an auction &quot;taking into account bid and overall profile quality.&quot; The inputs it names:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li><strong className="text-[#0A0A0A]">Profile quality:</strong> &quot;your rating, number of reviews, average response time, use of high-quality images, the verification checks&quot; you have completed.</li>
                  <li><strong className="text-[#0A0A0A]">Likelihood of a lead:</strong> your responsiveness (&quot;missed calls may negatively affect your responsiveness&quot;), how relevant your business is to the search, and whether message and booking leads are turned on.</li>
                  <li><strong className="text-[#0A0A0A]">Bid:</strong> what you are willing to pay for a lead.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Google adds that &quot;higher quality profiles, including those with images, may rank higher and may also pay lower costs per lead.&quot; If a business has several locations serving the same area, only its highest ranked ad shows.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  Reviews are the input most contractors can move fastest, and they come from your Google Business Profile. How to earn them without crossing Google&apos;s line on incentives is covered in{' '}
                  <Link href="/blog/local-seo-general-contractors" className={linkClass}>local SEO for general contractors</Link>.
                </p>

                <InlineCTA
                  headline="Running Local Services Ads Without Knowing Which Leads Became Jobs?"
                  body="We connect Local Services, Search, and your CRM so you can see cost per booked estimate and per signed project by channel, and we prepare your account for the move into Google Ads."
                  buttonLabel="Request a Free Marketing Assessment"
                />
              </section>

              {/* Responsiveness */}
              <section id="responsiveness" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Responsiveness Is Part of the Auction</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  In most ad platforms, a slow callback only costs you the lead. In Local Services it can also cost you position. Local Services Help advises you to &quot;respond to leads as soon as they come in&quot; and says a consistently fast response time could improve your ad&apos;s ranking.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  A few documented details are worth knowing:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li>A response time estimate appears once you have 2 or more message leads in the last 90 days, ranging from a few minutes to one day.</li>
                  <li>It is a weighted average over your business hours; if you have not set business hours, leads received between 7 AM and 9 PM are used.</li>
                  <li>In the United States and Canada, inbound calls through the Google forwarding number are recorded, and the customer hears that the call is from Google.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed">
                  Set business hours that match when someone actually answers, and decide in advance who picks up during the day. The broader problem of leads that never become appointments is covered in{' '}
                  <Link href="/blog/why-contractor-leads-dont-turn-into-appointments" className={linkClass}>why contractor leads do not turn into appointments</Link>.
                </p>
              </section>

              {/* Credits */}
              <section id="credits" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Credits Replaced Disputes</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Much of the older advice about Local Services tells contractors to dispute every bad lead. That advice is out of date. After migration, manual disputes are no longer supported, and Google Ads Help says that &quot;Google continuously assesses lead quality over a 30-day period,&quot; with leads judged poor quality, duplicate, or invalid credited automatically. Lead statuses read Charged, Not charged, In review, or Credited.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Local Services Help adds two limits that matter for a contractor:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li>&quot;Google no longer supports credits for &apos;job type not serviced&apos; and &apos;geo not serviced&apos; leads.&quot;</li>
                  <li>In most cases credits are applied to your balance within 30 days, and the original charge still appears on the invoice.</li>
                </ul>
                <CalloutBox type="warning" label="The Practical Consequence">
                  If a homeowner calls about a job you do not do, or from a town you do not serve, Google will not credit it. The only protection is getting your job types and service area right before the lead arrives.
                </CalloutBox>
              </section>

              {/* Service settings */}
              <section id="service-settings" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Service Areas and Job Types</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Because out of scope and out of area leads are not credited, these settings are the main lead quality control you have. Our recommendation, not a Google rule:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li>Turn off every job type you would not quote. A general contractor who only takes remodels and additions should not leave small repair job types on just because they are available.</li>
                  <li>Draw the service area around where you actually want to drive a crew, not the widest radius the platform allows.</li>
                  <li>After the migration, review these settings in Google Ads directly, since they no longer follow your Business Profile.</li>
                  <li>Use the lead feedback in the platform to mark unwanted leads, so the system has a signal about what you do not want.</li>
                </ul>
              </section>

              {/* Budget and bidding */}
              <section id="budget-bidding" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Budget and Bidding After the Migration</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  In the old dashboard, the bid was the maximum you were willing to pay for a lead, and the budget was set by the week. In Google Ads, a pay per lead campaign defaults to Maximize Conversions, the weekly budget becomes a daily average, and you can set one campaign level Target CPA. To keep different bids for different kinds of work, Google says you need separate campaigns.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Two practical notes, from our own account management rather than Google documentation:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li>When reading spend reports, remember that a weekly budget shown as a daily figure looks small. Compare like with like before deciding the budget changed.</li>
                  <li>A Target CPA far below what leads cost in your market tends to restrict delivery rather than make leads cheaper. Start from your recent actual cost per lead and adjust gradually.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed">
                  How Performance Max differs from a classic Search campaign, and where each fits, is covered in{' '}
                  <Link href="/blog/search-ads-vs-performance-max-for-general-contractors" className={linkClass}>Search Ads vs Performance Max for general contractors</Link>.
                </p>
              </section>

              {/* CRM */}
              <section id="crm" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Tracking LSA Leads in Your CRM</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Local Services leads mostly arrive as phone calls, and phone calls are the easiest leads to mislabel. A homeowner who found you through a Local Services ad and called the forwarding number often gets entered in the CRM as &quot;phone&quot; or &quot;referral,&quot; and the channel that produced the job never gets credit for it.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Give Local Services its own lead source in the CRM, and when a call comes in, match the caller&apos;s number against the lead list in the platform before choosing the source. Then compare channels on what matters: cost per booked estimate and cost per signed project, not cost per lead.
                </p>
                <CalloutBox type="tip" label="Hypothetical Illustration">
                  Imagine Local Services produces leads at a lower cost each than Search, but mostly for smaller jobs, while Search produces fewer, more expensive leads that include the large remodels. Judged on cost per lead, Local Services wins. Judged on gross profit per dollar spent, the answer could flip. This is a hypothetical illustration, not an industry benchmark; only your own CRM data can settle it.
                </CalloutBox>
                <p className="text-[#667085] leading-relaxed mt-4">
                  The tracking setup for the Search side of the account is covered in{' '}
                  <Link href="/blog/how-to-track-calls-and-leads-from-google-ads" className={linkClass}>how to track calls and leads from Google Ads</Link>.
                </p>
              </section>

              {/* Fit */}
              <section id="fit" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Where LSA Fits for a General Contractor</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Local Services tends to suit a contractor who can answer quickly, has a solid review base, and wants homeowners who are ready to talk now. It gives less control than a Search campaign: no keywords, no landing page, no ad copy to test. For specialized or very high value project types, a Search campaign that you build around specific searches and a strong landing page usually gives more room to filter.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  Many contractors run both and let the CRM decide the split. Local Services also differs from marketplaces where a request is shared among several pros; Google&apos;s policy says advertisers &quot;may not sell or pass leads to other businesses,&quot; as covered in{' '}
                  <Link href="/blog/angi-leads-vs-google-ads-for-contractors" className={linkClass}>Angi Leads vs Google Ads for contractors</Link>.
                </p>
              </section>

              {/* Mistakes */}
              <section id="mistakes" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Common Mistakes</h2>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1">
                  <li>Leaving job types on that you never quote, then expecting a credit for those leads</li>
                  <li>Drawing a service area wider than the crew is willing to drive</li>
                  <li>Business hours that do not match when someone answers, so missed calls become paid leads and hurt responsiveness</li>
                  <li>Planning to dispute bad leads after the migration, when manual disputes no longer exist</li>
                  <li>Not downloading old performance reports before the migration</li>
                  <li>Changing service areas in the Business Profile and assuming the migrated campaign follows</li>
                  <li>Logging Local Services calls in the CRM as &quot;phone&quot; or &quot;referral&quot;</li>
                  <li>Judging Local Services against Search on cost per lead instead of cost per signed project</li>
                  <li>Starting the D-U-N-S and background check process the week you want ads to run</li>
                </ul>
              </section>

              {/* Final answer */}
              <section id="final-answer" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Local Services Ads: Final Answer</h2>
                <CalloutBox type="tip" label="Summary">
                  Local Services Ads charge per valid contact, rank on bid plus profile quality and responsiveness, and are moving into Google Ads as Performance Max with pay per lead goals. After the move, disputes are gone, budgets are daily, and manual bids are replaced by Maximize Conversions with an optional Target CPA. Your real controls are verification, reviews, response speed, job types, and service area.
                </CalloutBox>
                <ol className="list-decimal list-inside space-y-2 text-sm text-[#667085] leading-relaxed pl-1 mt-5">
                  <li>Confirm your category and area are available in your account.</li>
                  <li>Start verification early: D-U-N-S number, owner and crew background checks, insurance certificate, licenses.</li>
                  <li>Turn off job types you do not quote and size the service area to where you work.</li>
                  <li>Set business hours to when someone answers, and answer fast.</li>
                  <li>Build reviews through your Google Business Profile and add quality photos.</li>
                  <li>Before your migration date, download old reports and write down current settings.</li>
                  <li>Give Local Services its own source in the CRM and compare channels on signed projects.</li>
                </ol>
              </section>

              {/* FAQ */}
              <section id="faq" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-6">Frequently Asked Questions</h2>
                {article.faq && <FAQSection items={article.faq} />}
              </section>

              {/* End CTA */}
              <EndArticleCTA
                headline="Get More From Local Services Ads Before and After the Migration"
                body="We review your verification, job types, service area, and lead handling, then track every Local Services lead to the signed project so you know what the channel is really worth."
                buttonLabel="Schedule a Free Marketing Assessment"
              />

              {/* Related Articles */}
              <RelatedArticles articles={relatedArticles} locale="en-US" />
            </article>

            {/* Desktop ToC sidebar */}
            <aside className="hidden lg:block w-56 shrink-0 sticky top-24 self-start" aria-label="Article navigation">
              <TableOfContents items={tocItems} variant="desktop" />
            </aside>
          </div>
        </div>
      </main>
    </>
  )
}
