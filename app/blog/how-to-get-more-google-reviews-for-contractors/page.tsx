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

const SLUG = 'how-to-get-more-google-reviews-for-contractors'
const ARTICLE_ID = 'google-reviews-for-contractors'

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
  { id: 'why-reviews-matter', label: 'Why Reviews Matter More for Contractors', level: 2 as const },
  { id: 'the-rules', label: 'The Rules Before the Tactics', level: 2 as const },
  { id: 'google-policy', label: "Google's policy", level: 3 as const },
  { id: 'ftc-rule', label: 'The FTC rule', level: 3 as const },
  { id: 'review-link', label: 'Get Your Official Review Link and QR Code', level: 2 as const },
  { id: 'when-to-ask', label: 'When to Ask on a Construction Project', level: 2 as const },
  { id: 'how-to-ask', label: 'How to Ask (and What Not to Say)', level: 2 as const },
  { id: 'system', label: 'Turn It Into a System, Not a Favor', level: 2 as const },
  { id: 'replying', label: 'Replying to Every Review', level: 2 as const },
  { id: 'negative-reviews', label: 'Handling Negative Reviews', level: 2 as const },
  { id: 'mistakes', label: 'Common Mistakes', level: 2 as const },
  { id: 'final-answer', label: 'Google Reviews: Final Answer', level: 2 as const },
  { id: 'faq', label: 'Frequently Asked Questions', level: 2 as const },
]

const breadcrumbs = [
  { label: 'Home', href: '/' },
  { label: 'Blog', href: '/blog' },
  { label: 'How to Get More Google Reviews for Your Construction Company' },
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
                href="/br/blog/como-conseguir-mais-avaliacoes-no-google-para-contractors"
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
                  Most general contractors finish good projects every month and still have a thin Google review count. The work is not the problem. The problem is that nobody asks at the right moment, in the right way, through the right link, every single time.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Our{' '}
                  <Link href="/blog/local-seo-general-contractors" className={linkClass}>local SEO guide for general contractors</Link>{' '}
                  explains where reviews sit in local ranking and draws the line on incentives. This article is the practical follow-up: the exact rules from Google and the Federal Trade Commission, how to get the official review link, when to ask during a construction project, what you can and cannot say in the request, and how to reply once reviews come in.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  Every rule below comes from Google Business Profile Help, the Maps user contributed content policy, or the FTC&apos;s own guidance on its consumer reviews rule. Anything that is our recommendation rather than a published rule is labeled as such. This is not legal advice; if a review practice raises a real legal question, ask an attorney.
                </p>
              </section>

              {/* Why reviews matter */}
              <section id="why-reviews-matter" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Why Reviews Matter More for Contractors</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Reviews do three separate jobs for a general contractor, and each one is documented:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li><strong className="text-[#0A0A0A]">Local ranking.</strong> Google names prominence as one of the three local ranking factors, and review count and score are part of prominence.</li>
                  <li><strong className="text-[#0A0A0A]">Local Services Ads.</strong> Google lists rating and number of reviews inside the profile quality that ranks Local Services Ads, as covered in{' '}
                    <Link href="/blog/google-local-services-ads-for-general-contractors" className={linkClass}>Google Local Services Ads for general contractors</Link>.</li>
                  <li><strong className="text-[#0A0A0A]">The homeowner&apos;s decision.</strong> A remodel is an expensive purchase from a stranger who will work inside the house. Reviews are often the first evidence a homeowner checks before calling.</li>
                </ul>
                <CalloutBox type="info" label="Straight from Google">
                  Google&apos;s own tips page says &quot;a mix of positive and negative feedback often feels more trustworthy.&quot; The goal is a steady flow of genuine reviews, not a perfect 5.0 built by filtering who gets asked.
                </CalloutBox>
              </section>

              {/* The rules */}
              <section id="the-rules" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">The Rules Before the Tactics</h2>
                <p className="text-[#667085] leading-relaxed mb-6">
                  Most review advice online skips the rules and goes straight to tactics, and several popular tactics break them. Two sets of rules apply to a US contractor at the same time: Google&apos;s content policy, which decides whether a review stays on your profile, and the FTC&apos;s rule, which is federal law.
                </p>

                <h3 id="google-policy" className="text-lg font-bold text-[#0A0A0A] mb-3 scroll-mt-28">Google&apos;s policy</h3>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Google&apos;s Maps content policy allows merchants to &quot;solicit or encourage the posting of content that does represent a genuine experience,&quot; without offering incentives and without &quot;attempting to influence the rating or the contents of the review.&quot; Under the same policy, a business may not:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li>Offer payment, discounts, free goods, or free services in exchange for posting a review, or for revising or removing a negative one</li>
                  <li>&quot;Discourage or prohibit negative reviews, or selectively solicit positive reviews from customers&quot;</li>
                  <li>Require or pressure customers to leave a review while on the premises</li>
                  <li>Request that specific content be included in the review</li>
                  <li>Ask staff to collect a certain number of reviews, or reviews that mention a specific staff member</li>
                  <li>Post content based on a conflict of interest, which Google says can include current or former employment, contractual relationships, family ties, and competitors</li>
                </ul>
                <CalloutBox type="warning" label="What it means in practice">
                  A gift card for a review, a discount on the next job, an owner&apos;s relative leaving five stars, a crew bonus tied to review counts, and a &quot;please mention our kitchen work in Newton&quot; script all fall on the wrong side of this policy. Google says violating content is removed, and that enforcement can range from suspending account privileges to terminating the account.
                </CalloutBox>

                <h3 id="ftc-rule" className="text-lg font-bold text-[#0A0A0A] mb-3 mt-6 scroll-mt-28">The FTC rule</h3>
                <p className="text-[#667085] leading-relaxed mb-4">
                  The FTC&apos;s Rule on the Use of Consumer Reviews and Testimonials went into effect on October 21, 2024, and the FTC says it authorizes courts to impose civil penalties for knowing violations. Three points from the FTC&apos;s own question and answer page matter most for a contractor:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li><strong className="text-[#0A0A0A]">Incentives tied to sentiment.</strong> The rule prohibits incentives with an express or implied requirement that the review express a particular sentiment. The FTC&apos;s own example of an implied condition is &quot;Tell us how much you loved your visit.&quot; Google is stricter: it prohibits incentives for reviews altogether.</li>
                  <li><strong className="text-[#0A0A0A]">Asking only happy customers.</strong> The FTC says the rule does not specifically prohibit this, &quot;but this practice could violate the FTC Act.&quot; Google&apos;s policy prohibits it outright as selective solicitation.</li>
                  <li><strong className="text-[#0A0A0A]">Insiders.</strong> Reviews from employees, owners, and relatives need a clear and conspicuous disclosure of the relationship under the FTC&apos;s guidance. On Google, a review based on that kind of relationship is a conflict of interest and is not allowed.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed">
                  The FTC also notes that agencies and reputation management companies are not immune from liability. If someone sells you a review program, the rules above still apply to what they do in your name.
                </p>
              </section>

              {/* Review link */}
              <section id="review-link" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Get Your Official Review Link and QR Code</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Every extra step between the request and the review form loses people. Google provides an official link and QR code that open the review form for your profile directly. According to Google Business Profile Help:
                </p>
                <ol className="list-decimal list-inside space-y-2 text-sm text-[#667085] leading-relaxed pl-1 mb-4">
                  <li>Go to your Business Profile.</li>
                  <li>Select <strong className="text-[#0A0A0A]">Read reviews</strong>, then <strong className="text-[#0A0A0A]">Get more reviews</strong>.</li>
                  <li>Copy the link, or right click the QR code and save the image.</li>
                </ol>
                <CalloutBox type="tip" label="Use a computer for this">
                  Google says review QR codes can currently be generated only in a computer browser, not on mobile devices. Generate the code once on a desktop and save the file where the office can reuse it.
                </CalloutBox>
                <p className="text-[#667085] leading-relaxed mt-4 mb-4">
                  Google suggests placing the link on receipts, in thank you emails, at the end of chat conversations, and as a printed QR code, and adds that requests can go out by email, WhatsApp, or a Facebook post. For a contractor, the natural places are the closeout email, the final invoice, the text message that follows the final walkthrough, and a printed card left with the homeowner.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  One detail to tell homeowners: Google says customers must be signed in to a Google Account to leave a review, and that the account can be created with a non Gmail email address. Some homeowners stop at the sign in screen and assume they cannot review without Gmail.
                </p>
              </section>

              {/* When to ask */}
              <section id="when-to-ask" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">When to Ask on a Construction Project</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Google does not set a timing rule, so this section is our recommendation. A restaurant can ask at the table. A construction project has a long arc, and the right moment is when the homeowner can judge the whole job:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li><strong className="text-[#0A0A0A]">Right after the final walkthrough,</strong> once the punch list is closed. The result is in front of them and the memory of the process is fresh.</li>
                  <li><strong className="text-[#0A0A0A]">Not at the walkthrough itself with a phone in their hand.</strong> Google&apos;s policy says merchants should not require or pressure users to leave reviews while on the premises. Leave the card or send the link later the same day.</li>
                  <li><strong className="text-[#0A0A0A]">On long projects, still wait for completion.</strong> A review in the middle of demolition describes a job that is not finished yet.</li>
                  <li><strong className="text-[#0A0A0A]">One reminder, a few days later.</strong> People mean to do it and forget. A single, polite follow up is reasonable; repeated pressure is not.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed">
                  The rule that matters more than timing is coverage: the request goes to every completed project, not only to the clients the crew thinks were happy. That is both Google&apos;s policy and the only way the review profile reflects the business honestly.
                </p>
              </section>

              {/* How to ask */}
              <section id="how-to-ask" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">How to Ask (and What Not to Say)</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  A compliant request is short, personal, neutral about the rating, and silent about what the review should say. Something like this:
                </p>
                <div className="bg-[#F4F6F8] border border-[#D0D5DD] px-5 py-4 my-6 text-sm text-[#0A0A0A]">
                  <p className="font-bold mb-2">Example request (ours, adapt it to your voice)</p>
                  <p className="text-[#667085]">&quot;Hi Sarah, thank you for trusting us with your kitchen. If you have a minute, we would appreciate an honest review of your experience on Google. It helps other homeowners know what working with us is like. Here is the direct link: [review link]. Thanks again, Mike.&quot;</p>
                </div>
                <p className="text-[#667085] leading-relaxed mb-4">
                  What to leave out, and why:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li><strong className="text-[#0A0A0A]">&quot;Five stars would mean a lot.&quot;</strong> That is an attempt to influence the rating, which Google&apos;s policy excludes.</li>
                  <li><strong className="text-[#0A0A0A]">&quot;Please mention our bathroom remodeling in Quincy.&quot;</strong> Google prohibits requesting that specific content be included. Keyword scripts for reviews are a common SEO tip, and they are against the policy.</li>
                  <li><strong className="text-[#0A0A0A]">&quot;If you loved working with us, leave a review.&quot;</strong> It reads as a filter for happy customers, and the FTC uses a very similar phrase as its example of an implied sentiment condition.</li>
                  <li><strong className="text-[#0A0A0A]">Anything attached to the review.</strong> No discount, no gift card, no raffle, no warranty extension.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed">
                  Asking for an honest review of the experience, in the customer&apos;s own words, is exactly what the policy allows. The homeowner will usually mention the project type and the town without being asked, because that is what they remember.
                </p>
              </section>

              {/* System */}
              <section id="system" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Turn It Into a System, Not a Favor</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Review counts stay low when asking depends on someone remembering. The fix is to attach the request to a step that already exists in the process. Our recommendation:
                </p>
                <ol className="list-decimal list-inside space-y-2 text-sm text-[#667085] leading-relaxed pl-1 mb-4">
                  <li>Add a &quot;project complete&quot; stage to the CRM pipeline, after the final walkthrough.</li>
                  <li>Moving a project to that stage triggers the review request by email and text, with the official link.</li>
                  <li>A single reminder goes out a few days later if no review has appeared.</li>
                  <li>One person in the office owns the process, and the request goes out for every project, without exception.</li>
                  <li>Once a month, compare completed projects, requests sent, and new reviews. If requests are not going out, the review count will show it.</li>
                </ol>
                <p className="text-[#667085] leading-relaxed mb-4">
                  The same CRM discipline that keeps leads from going cold, described in{' '}
                  <Link href="/blog/how-to-follow-up-with-contractor-leads" className={linkClass}>how to follow up with contractor leads</Link>, works at the other end of the project. And do not tie crew pay to review counts: Google&apos;s policy specifically lists asking staff to solicit a certain number of reviews.
                </p>

                <InlineCTA
                  headline="Want Reviews to Come In Without Chasing Them?"
                  body="We set up the closeout stage in your CRM, the compliant review request, and the reply routine, so every finished project gets asked the same way."
                  buttonLabel="Request a Free Marketing Assessment"
                />
              </section>

              {/* Replying */}
              <section id="replying" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Replying to Every Review</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  The mechanics, according to Google Business Profile Help:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li>You must verify the business before you can reply to reviews.</li>
                  <li>Google reviews replies against its policies. Replies usually take up to 10 minutes to review, but sometimes up to 30 days. If a reply is not approved, you are asked to edit it.</li>
                  <li>The reply appears as the business, not under your personal name.</li>
                  <li>The person who wrote the review is notified when you reply, and can still change their review after reading it.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Google&apos;s own reply guidance is short: be professional and polite, keep it short, personalize the reply, respond in a timely manner, and be conversational, not promotional. For a contractor that means thanking the homeowner by name, mentioning the project in a sentence, and skipping the sales pitch. A reply that offers a discount on the next job is the kind of promotion Google tells you to avoid.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  Replies are read by future customers as much as by the reviewer. A profile where every review, good or bad, has a calm and specific answer tells a homeowner how the company behaves when something goes wrong.
                </p>
              </section>

              {/* Negative reviews */}
              <section id="negative-reviews" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Handling Negative Reviews</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Every contractor who completes enough projects will get a negative review. Google&apos;s guidance for replying to one is specific:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li>Never share the reviewer&apos;s private information, and avoid personal attacks.</li>
                  <li>Be honest, explain limitations, and apologize when appropriate.</li>
                  <li>For complex issues, invite the reviewer to get in touch by phone or email to resolve it privately.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Google adds that a constructive reply may even encourage the customer to update their review. That happens because the problem was solved, not because something was offered for the change.
                </p>
                <CalloutBox type="warning" label="Watch out">
                  Offering a refund, a credit, or free work in exchange for removing or changing a negative review is prohibited by Google&apos;s policy, and the FTC says paying consumers to change or remove truthful negative reviews may violate the FTC Act. Fix the problem on its own merits; what the homeowner then does with the review is up to them.
                </CalloutBox>
                <p className="text-[#667085] leading-relaxed mt-4">
                  Flagging is for content that violates Google&apos;s content policies, such as a review from someone who was never a customer, or one based on a conflict of interest like a competitor. A review that feels unfair is not, by itself, a policy violation, and the better answer is a calm public reply.
                </p>
              </section>

              {/* Mistakes */}
              <section id="mistakes" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Common Mistakes</h2>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1">
                  <li>Asking only the clients the crew thinks were happy</li>
                  <li>Offering a discount, gift card, or raffle entry for reviews</li>
                  <li>Scripting the content of the review with service and city keywords</li>
                  <li>Asking for a review at the walkthrough with the homeowner holding the phone</li>
                  <li>Having employees, relatives, or partners review the business</li>
                  <li>Sending homeowners to a generic search instead of the official review link</li>
                  <li>Tying crew bonuses to review counts</li>
                  <li>Replying to reviews with promotions, or not replying at all</li>
                  <li>Offering a refund in exchange for removing a negative review</li>
                  <li>Leaving the request to memory instead of a CRM stage</li>
                </ul>
              </section>

              {/* Final answer */}
              <section id="final-answer" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Google Reviews: Final Answer</h2>
                <CalloutBox type="tip" label="Summary">
                  More Google reviews come from asking every completed project, at the right moment, through the official link, with a neutral request and nothing attached. Google allows asking for genuine reviews and prohibits incentives, selective asking, scripted content, and conflicted reviews. The FTC rule, in effect since October 21, 2024, adds federal penalties for incentives tied to sentiment.
                </CalloutBox>
                <ol className="list-decimal list-inside space-y-2 text-sm text-[#667085] leading-relaxed pl-1 mt-5">
                  <li>Get the official review link and QR code from a computer browser.</li>
                  <li>Ask after the final walkthrough, every project, with no incentive and no script.</li>
                  <li>Send one reminder, then stop.</li>
                  <li>Make it a CRM stage owned by one person, not a favor someone remembers.</li>
                  <li>Reply to every review, short and specific, with no promotions.</li>
                  <li>Take negative reviews offline to solve the problem, and flag only real policy violations.</li>
                </ol>
                <p className="text-[#667085] leading-relaxed mt-5">
                  Reviews are one piece of the local picture. For the website pages that turn a strong profile into calls, see{' '}
                  <Link href="/blog/what-every-general-contractor-website-should-include" className={linkClass}>what every general contractor website should include</Link>, and for the full plan, the{' '}
                  <Link href="/general-contractor-marketing" className={linkClass}>general contractor marketing guide</Link>.
                </p>
              </section>

              {/* FAQ */}
              <section id="faq" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-6">Frequently Asked Questions</h2>
                {article.faq && <FAQSection items={article.faq} />}
              </section>

              {/* End CTA */}
              <EndArticleCTA
                headline="Build a Review Profile That Wins the Call"
                body="We connect your project closeout, review requests, and replies into one routine that follows Google's policy, then track how local visibility turns into signed projects."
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
