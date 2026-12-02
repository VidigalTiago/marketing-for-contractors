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

const SLUG = 'search-ads-vs-performance-max-for-general-contractors'
const ARTICLE_ID = 'search-ads-vs-performance-max-for-general-contractors'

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
  { id: 'what-is-pmax', label: 'What Is a Performance Max Campaign?', level: 2 as const },
  { id: 'how-search-differs', label: 'How a Search Campaign Differs, in Practice', level: 2 as const },
  { id: 'keyword-control', label: 'Keyword Control: Search Keywords vs Search Themes', level: 2 as const },
  { id: 'how-they-compete', label: 'How Performance Max and Search Interact in the Same Account', level: 2 as const },
  { id: 'reporting-visibility', label: 'Reporting Visibility: What You Can and Cannot See', level: 2 as const },
  { id: 'negatives-brand-safety', label: 'Negative Keywords and Brand Exclusions in Performance Max', level: 2 as const },
  { id: 'lead-gen-setup', label: 'Setting Up Performance Max for Lead Generation', level: 2 as const },
  { id: 'lsa-context', label: 'Why This Matters More Now: the Local Services Ads Migration', level: 2 as const },
  { id: 'when-search', label: 'When to Use a Search Campaign', level: 2 as const },
  { id: 'when-pmax', label: 'When to Use Performance Max', level: 2 as const },
  { id: 'run-both', label: 'Running Both Together Instead of Choosing One', level: 2 as const },
  { id: 'mistakes', label: 'Common Mistakes When Choosing Between the Two', level: 2 as const },
  { id: 'final-answer', label: 'Search Ads vs Performance Max: Final Answer', level: 2 as const },
  { id: 'faq', label: 'Frequently Asked Questions', level: 2 as const },
]

const breadcrumbs = [
  { label: 'Home', href: '/' },
  { label: 'Blog', href: '/blog' },
  { label: 'Search Ads vs Performance Max for General Contractors' },
]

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
                href="/br/blog/search-ads-vs-performance-max-para-general-contractors"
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
                  A general contractor opening Google Ads for the first time, or auditing an account that has run Search campaigns for years, now faces a decision that barely existed a few years ago: whether to keep running keyword-based Search campaigns, add Performance Max alongside them, or let Performance Max take over entirely. The decision carries more weight in 2026 because Google is actively migrating Local Services Ads into Performance Max, which means a channel many contractors already depend on is changing shape underneath them.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  This is a different question from the{' '}
                  <Link href="/blog/google-ads-vs-local-services-ads" className="text-[#1565D8] underline underline-offset-2 hover:no-underline">Google Ads vs Local Services Ads comparison</Link>, which looks at two products built for different kinds of demand. Search and Performance Max sit inside the same Google Ads account, share billing and conversion data, and, as this article explains, do not actually compete against each other for the same auction the way two separate advertisers would.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  For the full strategy these campaign types fit into, see the{' '}
                  <Link href="/general-contractor-marketing" className="text-[#1565D8] underline underline-offset-2 hover:no-underline">general contractor marketing strategy guide</Link>.
                </p>
              </section>

              {/* What is PMax */}
              <section id="what-is-pmax" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">What Is a Performance Max Campaign?</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Performance Max is, in Google Ads Help&apos;s own words, &quot;a goal-based campaign type that allows you to access all of your Google Ads inventory from a single campaign,&quot; covering Search, Display, YouTube, Discover, Gmail, and Maps inventory at once.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Instead of keywords, the advertiser supplies conversion goals, with an optional ROAS or CPA target, creative assets (text, images, and video), audience signals to guide learning, a daily budget, and brand or placement exclusions for safety. Google&apos;s systems combine those inputs with automated bidding and creative assembly to decide, auction by auction, which channel and which asset combination to show.
                </p>
                <CalloutBox type="info" label="What Google Fills In for You">
                  Performance Max campaigns automatically create videos if none are uploaded. That is useful for a contractor without video assets, but it also means less control over what represents the brand unless you supply your own.
                </CalloutBox>
              </section>

              {/* How Search differs */}
              <section id="how-search-differs" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">How a Search Campaign Differs, in Practice</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  A Search campaign works the opposite way. Google Ads Help describes it as built for advertisers who want to &quot;write text ads and pick keywords&quot; with &quot;highly specific targeting,&quot; reaching &quot;people actively searching for what you offer.&quot; The contractor chooses keyword match types, writes the ads, sets bids or a bidding strategy tied to those keywords, and sees exactly which search terms matched, the mechanics covered in detail in the{' '}
                  <Link href="/blog/best-google-ads-keywords-for-general-contractors" className="text-[#1565D8] underline underline-offset-2 hover:no-underline">best Google Ads keywords guide for general contractors</Link>.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  The tradeoff is reach. Search only shows ads for queries matched by the account&apos;s keyword list, inside Google Search and Search Partner sites. It has no presence on Display, YouTube, Discover, Gmail, or Maps on its own.
                </p>
              </section>

              {/* Keyword control */}
              <section id="keyword-control" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Keyword Control: Search Keywords vs Search Themes</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Many contractors assume Performance Max has no equivalent of keywords. It has a close one, called search themes, and the distinction matters. Search themes let an advertiser &quot;indicate queries that you know your customers are looking for&quot; by adding words and phrases, up to 50 per asset group, that describe what customers are likely to search for.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Google Ads Help is explicit that search themes are &quot;optional and additive to the queries and placements Performance Max predicts will perform well based on your assets, feeds, and landing pages.&quot; They are a signal, not a target, and they carry &quot;the same prioritization as your phrase match and broad match keywords in your Search campaigns.&quot;
                </p>
                <p className="text-[#667085] leading-relaxed">
                  A contractor who types &quot;kitchen remodeling contractor&quot; into search themes is suggesting a direction to the AI, not locking in an exact-match keyword the way a Search campaign would.
                </p>
              </section>

              {/* How they compete */}
              <section id="how-they-compete" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">How Performance Max and Search Interact in the Same Account</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Running both does not create a bidding war inside the same account. When a search exactly matches, or is spell-corrected to, an exact-match keyword in a Search campaign, Google Ads Help states that &quot;a Search campaign with a keyword that exactly matches… will be preferred over Performance Max.&quot; If no keyword exactly matches across any match type, the campaign with the higher Ad Rank serves instead.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  Google frames this as campaigns within the same account that &quot;don&apos;t compete against each other to drive up bids.&quot; In practice, a contractor running a tightly built Search campaign for &quot;kitchen remodeling contractor [city]&quot; keeps that query under Search campaign control even with Performance Max active in the same account. Performance Max fills in the broader space the Search campaign&apos;s keyword list does not cover.
                </p>
              </section>

              {/* Reporting visibility */}
              <section id="reporting-visibility" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Reporting Visibility: What You Can and Cannot See</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  The sharpest practical difference is what you can see afterward. A Search campaign&apos;s search terms report shows every query that triggered an ad, with full attribution to a specific keyword.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Performance Max has its own search terms report, reached from the Campaigns menu by choosing &quot;Search terms and landing pages for Performance Max.&quot; It shows the search terms that triggered Performance Max ads, broken down by ad format, and which ones converted, but it explicitly excludes store visits and store sales conversions, and historical data is only available from March 2023 forward. For Display and Video inventory inside Performance Max, there is no equivalent query-level report at all; visibility there is limited to placement reports and content exclusion tools.
                </p>
                <CalloutBox type="warning" label="Read the Numbers Differently">
                  Google Ads Help recommends prioritizing conversion data over clicks and impressions when reading the Performance Max search terms report, since some conversions are recorded without a directly attributed click or impression, which can distort CTR and CPM figures compared to a Search campaign&apos;s cleaner click-based reporting.
                </CalloutBox>
              </section>

              {/* Negatives and brand safety */}
              <section id="negatives-brand-safety" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Negative Keywords and Brand Exclusions in Performance Max</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Control over what an ad will not show for also works differently. Negative keywords inside Performance Max &quot;are applicable to Search and Shopping inventory only.&quot; They have no effect on the Display, YouTube, or Discover placements inside the same campaign.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  For blocking a contractor&apos;s own brand name specifically, Google Ads Help recommends brand exclusions instead of negative keywords, because a brand exclusion list &quot;automatically block[s] common misspellings, variants, and subsidiary brands&quot; rather than requiring every variation typed manually, though for Performance Max, brand exclusions apply to &quot;Search, Shopping, and YouTube search inventory&quot; only, not Display or Discover.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  Google Ads Help is blunt about overusing keyword-level blocking in Performance Max: it describes negative keywords there as &quot;a highly restrictive control that can harm performance by preventing the AI from finding valuable traffic,&quot; reserving them for &quot;essential brand safety needs&quot; rather than general quality control.
                </p>
              </section>

              {/* Lead gen setup */}
              <section id="lead-gen-setup" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Setting Up Performance Max for Lead Generation</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Performance Max was originally associated with e-commerce, but Google Ads Help publishes specific guidance for lead generation goals, the ones a general contractor actually has. The recommended conversion actions are &quot;Contact,&quot; &quot;Submit Lead Form,&quot; &quot;Book Appointment,&quot; &quot;Sign-up,&quot; &quot;Request Quote,&quot; &quot;Qualified Lead,&quot; or &quot;Converted Lead,&quot; with the advice to &quot;optimize to deeper funnel conversion actions where possible&quot; rather than a shallow page-view style goal.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  For value-based bidding specifically, Google recommends choosing &quot;a conversion goal closest to a sale or closed deal that has at least 15 conversions in the last 30 days,&quot; and warns that a campaign needs &quot;1-2 weeks (or up to 6 weeks for more complex setups or low conversion volume)&quot; before it exits the learning phase and should be judged on performance.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  Lead quality gets its own guidance too: add qualifying questions to lead form assets, add reCAPTCHA and server-side validation on landing pages, and review placement reports to exclude irrelevant sites or apps and add irrelevant search terms as negative keywords to &quot;filter out unwanted traffic and improve lead quality.&quot; That is the same discipline a well-run Search campaign already requires.
                </p>

                <InlineCTA
                  headline="Not Sure Which Campaign Type Fits Your Account?"
                  body="We review your current Search and Local Services Ads setup, your conversion volume, and your lead quality before recommending whether Performance Max earns a place in your account."
                  buttonLabel="Request a Free Marketing Assessment"
                />
              </section>

              {/* LSA context */}
              <section id="lsa-context" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Why This Matters More Now: the Local Services Ads Migration</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  This decision carries more weight for contractors specifically because of a separate migration already underway. Google has been moving Local Services Ads out of its own standalone product and into Google Ads, where it now runs as a Performance Max campaign built around a pay-per-lead goal, starting August 2026 for selected home and storefront categories in the United States, expanding to service-area businesses in late 2026, and reaching non-US accounts and remaining categories in 2027.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  A contractor who has never built a conventional Performance Max campaign on purpose may already be running one through what used to be their Local Services Ads listing. That makes understanding how Performance Max actually behaves (its keyword signals, its reporting limits, its interaction with Search) relevant even without launching anything new. For the full comparison of the two lead sources, see the{' '}
                  <Link href="/blog/google-ads-vs-local-services-ads" className="text-[#1565D8] underline underline-offset-2 hover:no-underline">Google Ads vs Local Services Ads guide</Link>.
                </p>
              </section>

              {/* When to use Search */}
              <section id="when-search" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">When to Use a Search Campaign</h2>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1">
                  <li>Exact service-plus-location keyword control, such as bidding specifically on &quot;bathroom remodeling contractor [city]&quot; rather than letting a signal guide traffic</li>
                  <li>Full search-term-level attribution for every dollar spent, with no gaps in visibility</li>
                  <li>Account history concentrated in one or two services with clean existing performance data to optimize against</li>
                  <li>A small, tightly defined service area where keyword match types already cover the relevant searches</li>
                  <li>A need to apply negative keywords across every type of inventory the campaign touches, not just Search and Shopping</li>
                </ul>
              </section>

              {/* When to use PMax */}
              <section id="when-pmax" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">When to Use Performance Max</h2>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1">
                  <li>Reach beyond what the Search keyword list already covers (Display, YouTube, Discover, Gmail, and Maps) without building separate campaigns for each</li>
                  <li>Limited time to manage match types, bids, and ad copy variations on a day-to-day basis</li>
                  <li>Enough conversion volume to let Smart Bidding learn: Google&apos;s own minimum guidance is 15 conversions in 30 days for value-based bidding</li>
                  <li>Creative assets already available (photos, logo, short video) to feed asset groups with real material instead of relying on automated generation</li>
                  <li>A Local Services Ads presence that is migrating into this structure regardless of whether the contractor chooses it directly</li>
                </ul>
              </section>

              {/* Run both */}
              <section id="run-both" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Running Both Together Instead of Choosing One</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Google&apos;s own documentation frames Search and Performance Max as designed to complement each other, not as an either-or choice. The exact-match preference rule described earlier exists specifically so a well-built Search campaign is not replaced by Performance Max for its best, highest-intent keywords.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  A practical pattern for a general contractor is to keep tightly built Search campaigns for the handful of highest-intent, highest-value keyword themes the business already knows convert, while running Performance Max for everything else: broader reach, YouTube and Discover placements a contractor would otherwise never touch, and, now, the migrated Local Services Ads inventory. Choosing the same conversion goals across both, as Google Ads Help recommends, lets the two campaigns feed consistent signals into the same account&apos;s optimization rather than pulling in different directions.
                </p>
              </section>

              {/* Mistakes */}
              <section id="mistakes" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Common Mistakes When Choosing Between the Two</h2>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1">
                  <li>Assuming search themes in Performance Max function like exact-match keywords in a Search campaign</li>
                  <li>Pausing a well-performing Search campaign the moment Performance Max launches, instead of letting the exact-match preference rule let them coexist</li>
                  <li>Expecting the Performance Max search terms report to show the same granularity as a Search campaign&apos;s report</li>
                  <li>Applying negative keywords inside Performance Max and assuming they also block Display, YouTube, or Discover placements</li>
                  <li>Launching Performance Max for lead generation with a shallow conversion goal instead of a deeper-funnel action like Submit Lead Form or Qualified Lead</li>
                  <li>Judging a new Performance Max campaign&apos;s performance within the first week or two, before it exits the learning phase</li>
                  <li>Not reviewing placement and search term reports at all, on the assumption that automated means no maintenance required</li>
                  <li>Not realizing an existing Local Services Ads listing has already become a Performance Max campaign through the migration</li>
                </ul>
              </section>

              {/* Final answer */}
              <section id="final-answer" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Search Ads vs Performance Max: Final Answer</h2>
                <CalloutBox type="tip" label="Summary">
                  Search gives a contractor precise control over a defined set of keywords and full visibility into every query that spent money. Performance Max trades some of that control and visibility for reach across inventory a Search campaign cannot touch on its own, automated bidding, and, per Google&apos;s own guidance, the structure its migrated Local Services Ads traffic now runs through either way.
                </CalloutBox>
                <ol className="list-decimal list-inside space-y-2 text-sm text-[#667085] leading-relaxed pl-1 mt-5">
                  <li>Use Search campaigns for the specific, proven keyword themes the business already knows convert.</li>
                  <li>Add search themes to Performance Max asset groups as signals, not as a keyword list replacement.</li>
                  <li>Expect the exact-match keyword preference rule to protect a well-built Search campaign&apos;s best terms even with Performance Max active.</li>
                  <li>Review the Performance Max search terms report and placement report on a schedule, the same way a Search campaign&apos;s search terms get reviewed.</li>
                  <li>Use account-level negative keywords and brand exclusions deliberately, knowing each covers only specific inventory types.</li>
                  <li>Pick a deep-funnel lead generation conversion goal, not a shallow one, before judging Performance Max performance.</li>
                  <li>Give a new Performance Max campaign 1 to 6 weeks before evaluating it, per Google&apos;s own learning-phase guidance.</li>
                  <li>Treat the Local Services Ads migration as a reason to understand Performance Max now, even if nothing new is launched on purpose yet.</li>
                </ol>
                <p className="text-[#667085] leading-relaxed mt-5">
                  For how a Search account should be structured from the ground up, see the{' '}
                  <Link href="/blog/google-ads-for-general-contractors" className="text-[#1565D8] underline underline-offset-2 hover:no-underline">Google Ads for general contractors guide</Link>. For the budget side of this decision, see{' '}
                  <Link href="/blog/google-ads-budget-for-general-contractors" className="text-[#1565D8] underline underline-offset-2 hover:no-underline">how much general contractors should spend on Google Ads</Link>.
                </p>
              </section>

              {/* FAQ */}
              <section id="faq" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-6">Frequently Asked Questions</h2>
                {article.faq && <FAQSection items={article.faq} />}
              </section>

              {/* End CTA */}
              <EndArticleCTA
                headline="Build the Right Campaign Mix for Your Account"
                body="We audit Search, Local Services Ads, and Performance Max together (keyword control, reporting gaps, and lead quality) before recommending what belongs in your account."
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
