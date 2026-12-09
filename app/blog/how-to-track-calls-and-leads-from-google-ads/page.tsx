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

const SLUG = 'how-to-track-calls-and-leads-from-google-ads'
const ARTICLE_ID = 'track-calls-and-leads-from-google-ads'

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
  { id: 'what-tracking-means', label: 'What Tracking a Lead Actually Means', level: 2 as const },
  { id: 'four-call-types', label: 'The Four Ways Google Ads Tracks Phone Calls', level: 2 as const },
  { id: 'calls-from-ads', label: 'Calls from ads', level: 3 as const },
  { id: 'calls-from-website', label: 'Calls to a number on your website', level: 3 as const },
  { id: 'mobile-clicks', label: 'Clicks on a number on your mobile site', level: 3 as const },
  { id: 'imported-calls', label: 'Imported call conversions', level: 3 as const },
  { id: 'call-reporting', label: 'Turn On Call Reporting First', level: 2 as const },
  { id: 'call-length', label: 'Choosing a Minimum Call Length', level: 2 as const },
  { id: 'website-setup', label: 'Setting Up Website Call Tracking Without Breaking It', level: 2 as const },
  { id: 'third-party', label: 'If You Already Use a Call Tracking Platform', level: 2 as const },
  { id: 'forms', label: 'Tracking Form Leads', level: 2 as const },
  { id: 'counting', label: 'Count Settings: One vs Every', level: 2 as const },
  { id: 'primary-secondary', label: 'Primary vs Secondary Conversion Actions', level: 2 as const },
  { id: 'closing-the-loop', label: 'Closing the Loop: Which Calls Became Jobs', level: 2 as const },
  { id: 'numbers-dont-match', label: 'Why the Numbers Never Match Exactly', level: 2 as const },
  { id: 'mistakes', label: 'Common Tracking Mistakes Contractors Make', level: 2 as const },
  { id: 'final-answer', label: 'How to Track Calls and Leads: Final Answer', level: 2 as const },
  { id: 'faq', label: 'Frequently Asked Questions', level: 2 as const },
]

const breadcrumbs = [
  { label: 'Home', href: '/' },
  { label: 'Blog', href: '/blog' },
  { label: 'How to Track Calls and Leads From Google Ads' },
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
                href="/br/blog/como-rastrear-ligacoes-e-leads-do-google-ads"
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
                  A homeowner who needs a kitchen gutted or an addition framed rarely fills out a form and waits. Many of them call. For a general contractor, that makes the phone the most important conversion point in a Google Ads account, and also the easiest one to lose: a call that rings at the office, gets answered, and turns into an estimate, but never reaches Google Ads as a conversion, looks exactly like a click that went nowhere.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  That gap is one of the first things to rule out when a campaign seems dead, as covered in{' '}
                  <Link href="/blog/contractor-google-ads-not-generating-leads" className={linkClass}>why contractor Google Ads are not generating leads</Link>. This article goes one level deeper: the specific ways Google Ads can record a call or a form, the settings that quietly decide what gets counted, and how to send the real outcome back from your CRM so bidding learns from signed work instead of noise.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  For the strategy this tracking supports, see the{' '}
                  <Link href="/general-contractor-marketing" className={linkClass}>general contractor marketing strategy guide</Link>. Every Google Ads mechanic below comes from Google Ads Help; anything that is a judgment call rather than documented behavior is labeled as such.
                </p>
              </section>

              {/* What tracking means */}
              <section id="what-tracking-means" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">What Tracking a Lead Actually Means</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  In Google Ads, a lead only exists once it is recorded by a conversion action and tied back to the ad interaction that produced it. Everything else, including a full voicemail box and a busy front desk, is invisible to the account and therefore invisible to Smart Bidding.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  It helps to think of tracking in two halves:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li><strong className="text-[#0A0A0A]">Capture:</strong> recording that a call or a form submission happened, and which ad, campaign, and keyword it came from.</li>
                  <li><strong className="text-[#0A0A0A]">Outcome:</strong> telling Google Ads, later, which of those contacts became a qualified lead, a booked appointment, or a signed project.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed">
                  A common pattern is an account with some version of capture and nothing at all for outcome. The sections below cover both, starting with calls, because that is where most of the leakage happens.
                </p>
              </section>

              {/* Four call types */}
              <section id="four-call-types" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">The Four Ways Google Ads Tracks Phone Calls</h2>
                <p className="text-[#667085] leading-relaxed mb-6">
                  Google Ads Help states plainly that &quot;there are 4 ways to track phone call conversions.&quot; They measure different moments, and a contractor usually needs more than one.
                </p>

                <h3 id="calls-from-ads" className="text-lg font-bold text-[#0A0A0A] mb-3 scroll-mt-28">Calls from ads</h3>
                <p className="text-[#667085] leading-relaxed mb-6">
                  This covers people who tap to call directly from a call-only ad or from a call or location asset attached to your ad, without visiting the site. You set a minimum call length, and every call that lasts at least that long counts as a conversion. It depends on call reporting being turned on, which uses Google forwarding numbers. Google Ads Help also notes that calls straight from ads can only be tracked when they come from mobile devices.
                </p>

                <h3 id="calls-from-website" className="text-lg font-bold text-[#0A0A0A] mb-3 scroll-mt-28">Calls to a number on your website</h3>
                <p className="text-[#667085] leading-relaxed mb-6">
                  This covers the homeowner who clicks the ad, reads your service page, and then dials the number shown there. The Google tag plus a phone snippet lets a Google forwarding number &quot;dynamically replace your website number for users who clicked an ad.&quot; Visitors who arrived any other way still see your normal number. As with calls from ads, a call counts once it passes the minimum length you set.
                </p>

                <h3 id="mobile-clicks" className="text-lg font-bold text-[#0A0A0A] mb-3 scroll-mt-28">Clicks on a number on your mobile site</h3>
                <p className="text-[#667085] leading-relaxed mb-6">
                  This counts taps on a phone number link, image, or button on your mobile site. Google Ads Help is explicit that it &quot;only tracks clicks on your phone number, not actual phone calls.&quot; A tap that ends in a hang-up before the phone rings still counts, which makes this the weakest of the four signals.
                </p>

                <h3 id="imported-calls" className="text-lg font-bold text-[#0A0A0A] mb-3 scroll-mt-28">Imported call conversions</h3>
                <p className="text-[#667085] leading-relaxed mb-4">
                  This is how you tell Google Ads which tracked calls &quot;lead to sales or other valuable customer actions.&quot; You keep the caller&apos;s phone number and the outcome in your own system and upload it; Google matches it to calls its forwarding numbers already recorded. It is covered in detail in the section on closing the loop below.
                </p>
                <CalloutBox type="info" label="The Common Thread">
                  Google Ads Help states that tracking calls from ads, tracking calls from a website, and importing call conversions all require Google forwarding numbers. Only the mobile click method works without them, which is also why it is the only one that cannot tell you whether a conversation actually happened.
                </CalloutBox>
              </section>

              {/* Call reporting */}
              <section id="call-reporting" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Turn On Call Reporting First</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Call reporting is the switch that puts Google forwarding numbers on your call assets and call ads, and turning it on creates a default &quot;Calls from ads&quot; conversion action. Google Ads Help lists what it records: call duration, call start time, whether the call was connected, and the caller&apos;s phone number for calls over 15 seconds. The call details view adds start and end time, whether the call was missed or received, the caller&apos;s area code, and the call type.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  A few details matter for a contractor:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li>Call reporting for call assets is only available on the Search Network.</li>
                  <li>Forwarding numbers try to match your area code and otherwise fall back to a local or toll-free number.</li>
                  <li>Because Google owns the numbers, they &quot;can change or be reassigned.&quot; Never print a forwarding number on a truck, a yard sign, or a business card.</li>
                  <li>You are not charged when someone dials a forwarding number by hand.</li>
                  <li>Forwarding numbers are only available in a listed set of countries, which includes the United States.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed">
                  Call assets can also be scheduled so the number only shows when someone can answer. Google Ads Help describes this as setting numbers &quot;to appear only when your business can accept calls,&quot; which is worth doing for any contractor whose office closes at five.
                </p>
              </section>

              {/* Call length */}
              <section id="call-length" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Choosing a Minimum Call Length</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  The minimum call length is the single setting that decides whether a call becomes a conversion. Google Ads Help does not prescribe a number for your business, so this is a judgment call, and it should come from your own call log rather than from a template.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  A practical way to set it: pull a few weeks of call details, listen to or review a sample, and note how long a real inquiry takes before it clearly becomes one (the caller describes a project, an address, a timeline). Wrong numbers, robocalls, and vendors trying to sell you something tend to end quickly. Set the threshold just above where those junk calls cluster.
                </p>
                <CalloutBox type="tip" label="Hypothetical Illustration">
                  Suppose a remodeler reviews a month of calls and finds that solicitations and wrong numbers almost always end inside the first half minute, while real project inquiries run several minutes. A threshold just past that first cluster would filter most junk without dropping real leads. This is a hypothetical illustration, not an industry benchmark; your own calls decide the number.
                </CalloutBox>
                <p className="text-[#667085] leading-relaxed mt-4">
                  Duration is not the only option. Google also offers AI-qualified call conversions, which read the call for signs of intent such as booking a consultation, explained in{' '}
                  <Link href="/blog/why-contractor-leads-dont-turn-into-appointments" className={linkClass}>why contractor leads do not turn into appointments</Link>.
                </p>
              </section>

              {/* Website setup */}
              <section id="website-setup" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Setting Up Website Call Tracking Without Breaking It</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Website call tracking is where most setups quietly fail, because it depends on code on every page that shows the number. Google Ads Help lists the requirements: a business in an eligible country, a website you can edit, and the Google tag plus a phone snippet on each page where the number appears. The details that trip contractors up:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li><strong className="text-[#0A0A0A]">One number per page by default.</strong> &quot;Only one number can be tracked on a single page using the default Javascript tag.&quot; A header number and a different footer number need manual code changes.</li>
                  <li><strong className="text-[#0A0A0A]">Tag Manager wants the national format.</strong> The Google Tag Manager tag is &quot;not compatible with international number formats,&quot; so the number goes in without a plus sign.</li>
                  <li><strong className="text-[#0A0A0A]">Dynamic numbers need a verified domain.</strong> If another tool already swaps numbers on the page, Google &quot;can&apos;t verify the phone number by scanning your website&apos;s source code,&quot; so you verify the domain instead, by linking Search Console (recommended) or by placing the tag directly in the page HTML. Installing it through Tag Manager does not verify the domain.</li>
                  <li><strong className="text-[#0A0A0A]">Give it time.</strong> &quot;It can take up to an hour for your ads to be enabled for this conversion action.&quot;</li>
                  <li><strong className="text-[#0A0A0A]">Testing repeatedly needs a clean cookie.</strong> Google Ads Help says to delete the &quot;gwcc&quot; cookie before clicking your ad again for each new test.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed">
                  A new call conversion action can show as &quot;Unverified&quot; or &quot;Inactive&quot; for a while. That is normal; the status changes to active only after the first real conversion or a successful test. Tag Assistant, launched from the Goals area of Google Ads, is the quickest way to confirm the tag is actually firing. If your site is still missing the basics a call depends on, such as a visible number on every service page, start with{' '}
                  <Link href="/blog/what-every-general-contractor-website-should-include" className={linkClass}>what every general contractor website should include</Link>.
                </p>
              </section>

              {/* Third party */}
              <section id="third-party" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">If You Already Use a Call Tracking Platform</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Many contractors already pay for a call tracking service that records calls on its own numbers. That is fine, but it changes how the data reaches Google Ads. Google&apos;s own call conversion import &quot;requires Google forwarding numbers,&quot; and the call has to start from a call-only ad, a call asset, or a website call with Google tracking turned on. A platform using its own numbers connects through its own Google Ads integration, so the setup and its limits live in that vendor&apos;s documentation, not Google&apos;s.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  The rule that matters most is about duplication. When more than one conversion action tracks the same calls, Google Ads Help advises including only one of them in the Conversions column. Running Google&apos;s website call tracking and a third-party integration side by side, both as primary, counts every call twice and teaches Smart Bidding that your campaigns are doing twice as well as they are.
                </p>
              </section>

              {/* Forms */}
              <section id="forms" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Tracking Form Leads</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Form tracking is simpler than calls, but it has its own trap. The usual setup is a website conversion action that fires on the thank-you page or on a confirmed form submission event, through the Google tag. The thank-you page should only be reachable after a successful submission; if someone can land on it by refreshing or bookmarking, every visit becomes a lead.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  Forms also attract spam and bots, which inflate lead counts and pollute the signal bidding learns from. Google&apos;s own guidance on preventing invalid leads recommends reCAPTCHA and server-side validation on the form. How to separate real prospects from noise once they arrive is covered in{' '}
                  <Link href="/blog/how-to-generate-qualified-contractor-leads" className={linkClass}>how to generate qualified contractor leads</Link>.
                </p>
              </section>

              {/* Counting */}
              <section id="counting" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Count Settings: One vs Every</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Every conversion action has a count setting. &quot;Every&quot; counts each conversion after an ad click, and Google calls it &quot;a good choice if you&apos;d like to track and improve your sales.&quot; &quot;One&quot; &quot;counts only one conversion per ad click,&quot; and Google recommends it for leads because &quot;usually only one, unique lead per ad click likely adds value for your business.&quot;
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  The defaults are where contractors get caught:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li><strong className="text-[#0A0A0A]">&quot;One&quot; by default:</strong> calls from ads and calls to a phone number on your website.</li>
                  <li><strong className="text-[#0A0A0A]">&quot;Every&quot; by default:</strong> website actions, clicks on your number on your mobile website, and import actions.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed">
                  A form lead created as a standard website action starts on &quot;Every.&quot; A homeowner who submits twice, or calls after submitting, can then show up as two or three leads. For a contractor, changing lead actions to &quot;One&quot; is almost always right. Note that the change only applies to future conversions; past data stays as it was recorded.
                </p>
              </section>

              {/* Primary secondary */}
              <section id="primary-secondary" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Primary vs Secondary Conversion Actions</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  The Conversions column, the one Smart Bidding optimizes toward, includes only primary conversion actions. All conversions includes primary and secondary actions. That distinction is the cleanest way to keep useful but weak signals visible without letting them steer the budget.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  A reasonable structure for a contractor (our recommendation, not a Google rule):
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li><strong className="text-[#0A0A0A]">Primary:</strong> calls from ads and website calls above your minimum length, completed form submissions, and later the imported qualified or signed outcomes.</li>
                  <li><strong className="text-[#0A0A0A]">Secondary:</strong> clicks on the phone number, and any duplicate source tracking the same calls.</li>
                </ul>

                <InlineCTA
                  headline="Not Sure Your Calls Are Being Counted?"
                  body="We audit every conversion action in your account (call reporting, website call tracking, forms, count settings, and duplicates) before recommending a single change to your campaigns."
                  buttonLabel="Request a Free Marketing Assessment"
                />
              </section>

              {/* Closing the loop */}
              <section id="closing-the-loop" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Closing the Loop: Which Calls Became Jobs</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Capture tells Google that a conversation happened. It does not tell Google that the conversation was a $90,000 addition rather than someone asking whether you install gutters. That is what imports are for.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  For calls, Google&apos;s import file uses the caller&apos;s phone number, the call start time, and the conversion name, with optional conversion time and value. A few rules from Google Ads Help shape how often to upload:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li>Conversions within one day of the click may not be recordable yet, so Google suggests including an extra day of data in each upload. Duplicates are not counted.</li>
                  <li>&quot;Imported conversions can&apos;t be removed once they&apos;re imported,&quot; so check the file before you upload it.</li>
                  <li>Upload diagnostics are kept for 90 days after each upload.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed mb-4">
                  For form leads, the equivalent is enhanced conversions for leads, the successor to offline conversion import, which sends hashed first-party data from your CRM back to Google so a qualified or signed outcome is attributed to the ad that produced it.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  Which outcome to send back is a business decision. For many contractors the booked appointment is the most useful one, because it arrives quickly enough to train bidding; the signed contract is the one to measure profitability against. How to turn those outcomes into a return figure is covered in{' '}
                  <Link href="/blog/contractor-marketing-roi" className={linkClass}>how to calculate contractor marketing ROI</Link>.
                </p>
              </section>

              {/* Numbers dont match */}
              <section id="numbers-dont-match" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Why the Numbers Never Match Exactly</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  An office manager who counts calls on a notepad will never match the Google Ads report line for line, and some of the gap is by design:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li>Calls are reported on the day they happen, but call conversions are reported on the day of the ad click.</li>
                  <li>Calls under your minimum length appear in call details but not as conversions.</li>
                  <li>Hand-dialed calls to a forwarding number count at the campaign and ad group level, but not at the keyword or ad level.</li>
                  <li>Calls from referrals, repeat clients, trucks, and yard signs were never touched by an ad, and should not be in the report at all.</li>
                </ul>
                <CalloutBox type="warning" label="What a Real Gap Looks Like">
                  Small, explainable differences are normal. A real problem looks like a week of busy phones with zero recorded call conversions, a conversion action stuck on inactive, or a lead count that suddenly doubles after a new tool was installed. Those point to a broken tag or duplicate tracking, not to the campaign.
                </CalloutBox>
              </section>

              {/* Mistakes */}
              <section id="mistakes" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Common Tracking Mistakes Contractors Make</h2>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1">
                  <li>Tracking only form submissions in a business where most leads call</li>
                  <li>Using mobile number clicks as the main call conversion instead of tracked calls with a minimum length</li>
                  <li>Leaving form lead actions on the default &quot;Every&quot; count setting</li>
                  <li>Counting the same calls through Google call tracking and a third-party platform, both as primary</li>
                  <li>Printing a Google forwarding number on offline materials, even though Google can reassign it</li>
                  <li>Showing a call asset outside business hours, so after-hours calls go to voicemail</li>
                  <li>A thank-you page that can be reached without submitting the form</li>
                  <li>Never sending qualified or signed outcomes back, so bidding optimizes for any call at all</li>
                </ul>
              </section>

              {/* Final answer */}
              <section id="final-answer" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">How to Track Calls and Leads: Final Answer</h2>
                <CalloutBox type="tip" label="Summary">
                  Track calls from ads and calls from your website with Google forwarding numbers and a minimum call length that comes from your own call log. Track forms on a real submission. Count leads as &quot;One,&quot; keep weak signals secondary, avoid counting the same call twice, and send the qualified or signed outcome back so bidding learns what a job looks like.
                </CalloutBox>
                <ol className="list-decimal list-inside space-y-2 text-sm text-[#667085] leading-relaxed pl-1 mt-5">
                  <li>Turn on call reporting and schedule call assets to your answering hours.</li>
                  <li>Install the Google tag and the phone snippet on every page that shows your number.</li>
                  <li>Set a minimum call length based on a review of your actual calls.</li>
                  <li>Track form leads on a confirmed submission, protected by reCAPTCHA and server-side validation.</li>
                  <li>Change lead conversion actions to count &quot;One.&quot;</li>
                  <li>Make real leads primary; keep phone number clicks and duplicate sources secondary.</li>
                  <li>Import call outcomes and use enhanced conversions for leads for forms.</li>
                  <li>Check conversion action status with Tag Assistant whenever the site or tracking tools change.</li>
                </ol>
                <p className="text-[#667085] leading-relaxed mt-5">
                  For the account structure this tracking feeds, see the{' '}
                  <Link href="/blog/google-ads-for-general-contractors" className={linkClass}>Google Ads for general contractors guide</Link>.
                </p>
              </section>

              {/* FAQ */}
              <section id="faq" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-6">Frequently Asked Questions</h2>
                {article.faq && <FAQSection items={article.faq} />}
              </section>

              {/* End CTA */}
              <EndArticleCTA
                headline="Make Every Call Count in Your Google Ads Account"
                body="We connect call tracking, forms, and your CRM so your account learns from signed projects, not from wrong numbers and duplicate leads."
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
