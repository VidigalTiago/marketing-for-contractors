import type { Metadata } from 'next'
import Link from 'next/link'
import { getArticleBySlug, getAlternateLanguages, getRelatedArticles, SITE_URL } from '@/lib/articles'
import NavbarPtCTAWrapper from '@/components/blog/navbar-pt-cta-wrapper'
import TableOfContents from '@/components/blog/table-of-contents'
import RelatedArticles from '@/components/blog/related-articles'
import Breadcrumbs from '@/components/blog/breadcrumbs'
import FAQSection from '@/components/blog/faq-section'
import InlineCTA from '@/components/blog/inline-cta'
import EndArticleCTA from '@/components/blog/end-article-cta'
import ReadingProgress from '@/components/blog/reading-progress'
import CalloutBox from '@/components/blog/callout-box'

const SLUG = 'como-conseguir-mais-avaliacoes-no-google-para-contractors'
const ARTICLE_ID = 'google-reviews-for-contractors'

export async function generateMetadata(): Promise<Metadata> {
  const article = getArticleBySlug('pt-BR', SLUG)
  if (!article) return {}
  const alternates = getAlternateLanguages(ARTICLE_ID)
  return {
    title: article.seoTitle,
    description: article.metaDescription,
    alternates: {
      canonical: article.canonicalUrl,
      languages: {
        'en-US': alternates['en-US'] ?? '',
        'pt-BR': alternates['pt-BR'] ?? article.canonicalUrl,
        'x-default': alternates['en-US'] ?? article.canonicalUrl,
      },
    },
    openGraph: {
      title: article.seoTitle,
      description: article.metaDescription,
      url: article.canonicalUrl,
      locale: 'pt_BR',
      alternateLocale: ['en_US'],
      type: 'article',
      publishedTime: article.publishedDate,
      modifiedTime: article.updatedDate,
    },
  }
}

const tocItems = [
  { id: 'por-que-importa', label: 'Por Que Avaliação Pesa Mais Para Contractor', level: 2 as const },
  { id: 'as-regras', label: 'As Regras Antes das Táticas', level: 2 as const },
  { id: 'politica-do-google', label: 'A política do Google', level: 3 as const },
  { id: 'regra-da-ftc', label: 'A regra da FTC', level: 3 as const },
  { id: 'link-oficial', label: 'Pegue o Link Oficial e o QR Code', level: 2 as const },
  { id: 'quando-pedir', label: 'Quando Pedir Numa Obra', level: 2 as const },
  { id: 'como-pedir', label: 'Como Pedir (e o Que Não Dizer)', level: 2 as const },
  { id: 'sistema', label: 'Transforme em Processo, Não em Favor', level: 2 as const },
  { id: 'responder', label: 'Responder Toda Avaliação', level: 2 as const },
  { id: 'avaliacao-negativa', label: 'Como Lidar Com Avaliação Negativa', level: 2 as const },
  { id: 'erros', label: 'Erros Comuns', level: 2 as const },
  { id: 'resposta-final', label: 'Avaliações no Google: Resposta Final', level: 2 as const },
  { id: 'faq', label: 'Perguntas Frequentes', level: 2 as const },
]

const breadcrumbs = [
  { label: 'Home', href: '/' },
  { label: 'Blog', href: '/br/blog' },
  { label: 'Como Conseguir Mais Avaliações no Google Para Sua Construtora' },
]

const linkClass = 'text-[#1565D8] underline underline-offset-2 hover:no-underline'

export default function Page() {
  const article = getArticleBySlug('pt-BR', SLUG)
  const alternates = getAlternateLanguages(ARTICLE_ID)
  const relatedArticles = getRelatedArticles(ARTICLE_ID, 'pt-BR')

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
        inLanguage: 'pt-BR',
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
      <NavbarPtCTAWrapper />

      <main className="bg-white pt-28 pb-20" id="article-body">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Breadcrumbs + seletor de idioma */}
          <div className="flex items-start justify-between mb-8 flex-wrap gap-3">
            <Breadcrumbs items={breadcrumbs} />
            {alternates['en-US'] && (
              <Link
                href="/blog/how-to-get-more-google-reviews-for-contractors"
                className="text-xs text-[#667085] border border-[#D0D5DD] px-3 py-1.5 hover:border-[#1565D8] hover:text-[#1565D8] transition-colors"
                hrefLang="en-US"
              >
                EN · Read in English
              </Link>
            )}
          </div>

          {/* ToC mobile */}
          <div className="lg:hidden mb-8">
            <TableOfContents items={tocItems} variant="mobile" locale="pt-BR" />
          </div>

          <div className="flex gap-12">
            <article className="flex-1 min-w-0">

              {/* Cabeçalho do artigo */}
              <header className="mb-10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-5 h-px bg-[#1565D8]" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#1565D8]">
                    {article.category}
                  </span>
                  <span className="text-xs text-[#9EA5B3]">·</span>
                  <span className="text-xs text-[#9EA5B3]">{article.readingTime} min de leitura</span>
                </div>
                <h1 className="text-3xl lg:text-4xl font-black text-[#0A0A0A] tracking-tight leading-tight mb-4 text-balance">
                  {article.title}
                </h1>
                <p className="text-lg text-[#667085] leading-relaxed mb-6 max-w-2xl">
                  {article.excerpt}
                </p>
                <div className="flex items-center gap-4 text-xs text-[#9EA5B3] border-t border-[#F4F6F8] pt-4">
                  <span>Publicado em {new Date(article.publishedDate).toLocaleDateString('pt-BR', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  {article.updatedDate !== article.publishedDate && (
                    <span>· Atualizado em {new Date(article.updatedDate).toLocaleDateString('pt-BR', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  )}
                </div>
              </header>

              {/* Introdução */}
              <section className="mb-10 scroll-mt-28">
                <p className="text-[#667085] leading-relaxed mb-4">
                  A maioria dos general contractors entrega obra boa todo mês e mesmo assim tem pouca avaliação no Google. O problema não é o trabalho. É que ninguém pede na hora certa, do jeito certo, pelo link certo, em toda obra.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  O nosso{' '}
                  <Link href="/br/blog/seo-local-para-general-contractors" className={linkClass}>guia de SEO local para general contractors</Link>{' '}
                  mostra onde a avaliação entra no ranqueamento local e marca a linha do incentivo. Este artigo é a parte prática: as regras exatas do Google e da Federal Trade Commission (FTC, o órgão federal americano de defesa do consumidor), como pegar o link oficial de avaliação, em que momento da obra pedir, o que pode e o que não pode estar no pedido e como responder quando as avaliações chegam.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  Toda regra abaixo vem da Central de Ajuda do Perfil da Empresa no Google, da política de conteúdo do Google Maps ou do material da própria FTC sobre a regra de avaliações. O que é recomendação nossa, e não regra publicada, está marcado. Isto não é orientação jurídica: se uma prática de avaliação levantar dúvida legal de verdade, fale com um advogado.
                </p>
              </section>

              {/* Por que importa */}
              <section id="por-que-importa" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Por Que Avaliação Pesa Mais Para Contractor</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  A avaliação faz três trabalhos diferentes para o general contractor, e os três estão documentados:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li><strong className="text-[#0A0A0A]">Ranqueamento local.</strong> O Google cita a proeminência como um dos três fatores do ranqueamento local, e a quantidade e a nota das avaliações fazem parte dela.</li>
                  <li><strong className="text-[#0A0A0A]">Local Services Ads.</strong> O Google coloca a nota e o número de avaliações dentro da qualidade do perfil que ranqueia o Local Services Ads, como explicamos em{' '}
                    <Link href="/br/blog/google-local-services-ads-para-general-contractors" className={linkClass}>Google Local Services Ads para general contractors</Link>.</li>
                  <li><strong className="text-[#0A0A0A]">A decisão do dono da casa.</strong> Reforma é compra cara, feita com um desconhecido que vai trabalhar dentro da casa. A avaliação costuma ser a primeira prova que o cliente confere antes de ligar.</li>
                </ul>
                <CalloutBox type="info" label="Palavra do Google">
                  A própria página de dicas do Google diz que uma mistura de avaliações positivas e negativas costuma passar mais confiança. A meta é um fluxo constante de avaliações verdadeiras, não um 5,0 perfeito montado escolhendo a quem pedir.
                </CalloutBox>
              </section>

              {/* As regras */}
              <section id="as-regras" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">As Regras Antes das Táticas</h2>
                <p className="text-[#667085] leading-relaxed mb-6">
                  Quase todo conselho de avaliação na internet pula as regras e vai direto para a tática, e várias táticas populares quebram essas regras. Duas camadas valem ao mesmo tempo para o contractor nos Estados Unidos: a política de conteúdo do Google, que decide se a avaliação fica no perfil, e a regra da FTC, que é lei federal.
                </p>

                <h3 id="politica-do-google" className="text-lg font-bold text-[#0A0A0A] mb-3 scroll-mt-28">A política do Google</h3>
                <p className="text-[#667085] leading-relaxed mb-4">
                  A política de conteúdo do Google Maps permite que a empresa peça ou incentive a publicação de conteúdo que represente uma experiência verdadeira, desde que sem oferecer nada em troca e sem tentar influenciar a nota ou o conteúdo da avaliação. Pela mesma política, a empresa não pode:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li>Oferecer pagamento, desconto, produto ou serviço grátis em troca de avaliação, ou para mudar ou tirar uma avaliação negativa</li>
                  <li>Desencorajar ou proibir avaliação negativa, ou pedir avaliação só para quem deve elogiar</li>
                  <li>Exigir ou pressionar o cliente a avaliar enquanto está no local</li>
                  <li>Pedir que a avaliação traga um conteúdo específico</li>
                  <li>Pedir que a equipe junte um número certo de avaliações, ou avaliações que citem um funcionário</li>
                  <li>Publicar conteúdo com conflito de interesse, que o Google diz incluir emprego atual ou antigo, relação contratual, parentesco e concorrentes</li>
                </ul>
                <CalloutBox type="warning" label="Na prática">
                  Vale-presente por avaliação, desconto na próxima obra, parente do dono dando cinco estrelas, bônus da equipe ligado ao número de avaliações e o roteiro &quot;cite nossa cozinha em Newton&quot; ficam todos do lado errado da política. O Google diz que o conteúdo que viola a regra é removido e que a punição pode ir da suspensão de recursos da conta até o encerramento dela.
                </CalloutBox>

                <h3 id="regra-da-ftc" className="text-lg font-bold text-[#0A0A0A] mb-3 mt-6 scroll-mt-28">A regra da FTC</h3>
                <p className="text-[#667085] leading-relaxed mb-4">
                  A regra da FTC sobre o uso de avaliações e depoimentos de consumidores entrou em vigor em 21 de outubro de 2024, e a FTC diz que ela permite aos tribunais aplicar multa civil em violação consciente. Três pontos da página de perguntas e respostas da própria FTC pesam mais para o contractor:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li><strong className="text-[#0A0A0A]">Incentivo ligado ao tom.</strong> A regra proíbe incentivo com exigência, explícita ou implícita, de que a avaliação tenha um tom determinado. O exemplo da própria FTC de condição implícita é algo como &quot;conte o quanto você amou a sua visita&quot;. O Google é mais rígido: proíbe qualquer incentivo por avaliação.</li>
                  <li><strong className="text-[#0A0A0A]">Pedir só para cliente satisfeito.</strong> A FTC diz que a regra não proíbe isso de forma específica, mas que a prática pode violar o FTC Act, a lei geral do órgão. A política do Google proíbe direto, como pedido seletivo.</li>
                  <li><strong className="text-[#0A0A0A]">Gente de dentro.</strong> Avaliação de funcionário, dono ou parente precisa revelar a relação de forma clara e visível, pelas orientações da FTC. No Google, avaliação feita a partir dessa relação é conflito de interesse e não é aceita.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed">
                  A FTC lembra ainda que agência e empresa de gestão de reputação não estão livres de responsabilidade. Se alguém vender um programa de avaliações para você, as regras acima valem para o que ele fizer em nome da sua empresa.
                </p>
              </section>

              {/* Link oficial */}
              <section id="link-oficial" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Pegue o Link Oficial e o QR Code</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Cada passo a mais entre o pedido e o formulário de avaliação faz gente desistir. O Google oferece um link oficial e um QR code que abrem direto o formulário do seu perfil. Pela Central de Ajuda do Perfil da Empresa:
                </p>
                <ol className="list-decimal list-inside space-y-2 text-sm text-[#667085] leading-relaxed pl-1 mb-4">
                  <li>Abra o seu Perfil da Empresa.</li>
                  <li>Escolha <strong className="text-[#0A0A0A]">Read reviews</strong> (ler avaliações) e depois <strong className="text-[#0A0A0A]">Get more reviews</strong> (receber mais avaliações).</li>
                  <li>Copie o link, ou clique com o botão direito no QR code e salve a imagem.</li>
                </ol>
                <CalloutBox type="tip" label="Faça isso no computador">
                  O Google diz que, por enquanto, o QR code de avaliação só pode ser gerado no navegador do computador, não no celular. Gere uma vez no desktop e guarde o arquivo num lugar onde o escritório reaproveite.
                </CalloutBox>
                <p className="text-[#667085] leading-relaxed mt-4 mb-4">
                  O Google sugere colocar o link no recibo, no e-mail de agradecimento, no fim da conversa por chat e no QR code impresso, e diz que o pedido também pode sair por e-mail, WhatsApp ou post no Facebook. Para o contractor, os lugares naturais são o e-mail de encerramento da obra, a fatura final, a mensagem de texto depois da vistoria final e um cartão impresso deixado com o cliente.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  Um detalhe para avisar o cliente: o Google diz que é preciso estar conectado a uma Conta do Google para avaliar, e que dá para criar essa conta com um e-mail que não seja Gmail. Tem dono de casa que trava na tela de login e acha que sem Gmail não dá para avaliar.
                </p>
              </section>

              {/* Quando pedir */}
              <section id="quando-pedir" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Quando Pedir Numa Obra</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  O Google não define momento, então esta seção é recomendação nossa. Restaurante pede na mesa. Obra tem um arco longo, e a hora certa é quando o cliente consegue julgar o trabalho inteiro:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li><strong className="text-[#0A0A0A]">Logo depois da vistoria final,</strong> com a lista de pendências fechada. O resultado está na frente dele e a lembrança do processo está fresca.</li>
                  <li><strong className="text-[#0A0A0A]">Não na própria vistoria, com o celular na mão do cliente.</strong> A política do Google diz que a empresa não deve exigir nem pressionar avaliação enquanto a pessoa está no local. Deixe o cartão ou mande o link mais tarde, no mesmo dia.</li>
                  <li><strong className="text-[#0A0A0A]">Em obra longa, espere a entrega mesmo assim.</strong> Avaliação no meio da demolição fala de um trabalho que ainda não acabou.</li>
                  <li><strong className="text-[#0A0A0A]">Um lembrete, poucos dias depois.</strong> A pessoa quer avaliar e esquece. Um lembrete educado é razoável; insistir várias vezes já é pressão.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed">
                  Mais importante que o momento é a cobertura: o pedido vai para toda obra entregue, não só para os clientes que a equipe acha que ficaram felizes. Isso é a política do Google e é o único jeito de o perfil mostrar a empresa como ela é.
                </p>
              </section>

              {/* Como pedir */}
              <section id="como-pedir" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Como Pedir (e o Que Não Dizer)</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  O pedido dentro da regra é curto, pessoal, neutro sobre a nota e calado sobre o que a avaliação deve dizer. Como o cliente é americano, o texto sai em inglês; em português, a ideia é esta:
                </p>
                <div className="bg-[#F4F6F8] border border-[#D0D5DD] px-5 py-4 my-6 text-sm text-[#0A0A0A]">
                  <p className="font-bold mb-2">Exemplo de pedido (nosso, adapte ao seu jeito)</p>
                  <p className="text-[#667085]">&quot;Oi, Sarah, obrigado por confiar a sua cozinha à gente. Se tiver um minuto, uma avaliação sincera da sua experiência no Google ajudaria muito outros donos de casa a saber como é trabalhar com a gente. O link direto é este: [link de avaliação]. Obrigado de novo, Mike.&quot;</p>
                </div>
                <p className="text-[#667085] leading-relaxed mb-4">
                  O que deixar de fora, e por quê:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li><strong className="text-[#0A0A0A]">&quot;Cinco estrelas ajudariam muito.&quot;</strong> É tentativa de influenciar a nota, o que a política do Google exclui.</li>
                  <li><strong className="text-[#0A0A0A]">&quot;Cite a reforma do banheiro em Quincy, por favor.&quot;</strong> O Google proíbe pedir conteúdo específico na avaliação. Roteiro de palavra-chave para avaliação é dica comum de SEO, e é contra a política.</li>
                  <li><strong className="text-[#0A0A0A]">&quot;Se você amou trabalhar com a gente, deixe uma avaliação.&quot;</strong> Soa como filtro de cliente feliz, e a FTC usa uma frase muito parecida como exemplo de condição implícita de tom.</li>
                  <li><strong className="text-[#0A0A0A]">Qualquer coisa ligada à avaliação.</strong> Nada de desconto, vale-presente, sorteio ou garantia estendida.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed">
                  Pedir uma avaliação sincera da experiência, com as palavras do próprio cliente, é exatamente o que a política permite. O cliente costuma citar o tipo de obra e a cidade sem ninguém pedir, porque é disso que ele lembra.
                </p>
              </section>

              {/* Sistema */}
              <section id="sistema" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Transforme em Processo, Não em Favor</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  O número de avaliações fica baixo quando pedir depende de alguém lembrar. A saída é amarrar o pedido a uma etapa que já existe no processo. A nossa recomendação:
                </p>
                <ol className="list-decimal list-inside space-y-2 text-sm text-[#667085] leading-relaxed pl-1 mb-4">
                  <li>Crie no CRM uma etapa de &quot;obra entregue&quot;, depois da vistoria final.</li>
                  <li>Mover a obra para essa etapa dispara o pedido de avaliação por e-mail e mensagem de texto, com o link oficial.</li>
                  <li>Um único lembrete sai alguns dias depois, se a avaliação não apareceu.</li>
                  <li>Uma pessoa do escritório é dona do processo, e o pedido sai para toda obra, sem exceção.</li>
                  <li>Uma vez por mês, compare obras entregues, pedidos enviados e avaliações novas. Se o pedido não está saindo, o número de avaliações mostra.</li>
                </ol>
                <p className="text-[#667085] leading-relaxed mb-4">
                  A mesma disciplina de CRM que impede o lead de esfriar, descrita em{' '}
                  <Link href="/br/blog/como-fazer-follow-up-com-leads-de-contractors" className={linkClass}>como fazer follow-up com leads de contractors</Link>, funciona na outra ponta da obra. E não ligue o pagamento da equipe ao número de avaliações: a política do Google cita justamente pedir que a equipe junte um número certo de avaliações.
                </p>

                <InlineCTA
                  headline="Quer Que as Avaliações Cheguem Sem Correr Atrás?"
                  body="Montamos a etapa de entrega no seu CRM, o pedido de avaliação dentro da regra e a rotina de resposta, para toda obra entregue ser pedida do mesmo jeito."
                  buttonLabel="Solicitar uma Avaliação Gratuita de Marketing"
                  locale="pt-BR"
                />
              </section>

              {/* Responder */}
              <section id="responder" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Responder Toda Avaliação</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  A mecânica, pela Central de Ajuda do Perfil da Empresa:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li>A empresa precisa estar verificada para responder avaliação.</li>
                  <li>O Google confere a resposta contra a política. Costuma levar até 10 minutos, mas às vezes leva até 30 dias. Se a resposta não for aprovada, o Google pede para editar.</li>
                  <li>A resposta aparece em nome da empresa, não com o seu nome pessoal.</li>
                  <li>Quem escreveu a avaliação é avisado da resposta e ainda pode mudar a avaliação depois de ler.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed mb-4">
                  A orientação do próprio Google para responder é curta: seja profissional e educado, seja breve, personalize a resposta, responda no tempo certo e converse em vez de vender. Para o contractor, isso é agradecer o cliente pelo nome, citar a obra numa frase e deixar a venda de fora. Resposta que oferece desconto na próxima obra é o tipo de promoção que o Google pede para evitar.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  A resposta é lida pelo próximo cliente tanto quanto por quem avaliou. Um perfil em que toda avaliação, boa ou ruim, tem uma resposta calma e específica mostra ao dono da casa como a empresa se comporta quando algo dá errado.
                </p>
              </section>

              {/* Avaliação negativa */}
              <section id="avaliacao-negativa" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Como Lidar Com Avaliação Negativa</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Todo contractor que entrega obra suficiente vai receber uma avaliação negativa. A orientação do Google para responder é específica:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li>Nunca exponha informação pessoal de quem avaliou, e evite ataque pessoal.</li>
                  <li>Seja honesto, explique os limites e peça desculpa quando couber.</li>
                  <li>Em caso complexo, convide a pessoa a entrar em contato por telefone ou e-mail para resolver em particular.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed mb-4">
                  O Google acrescenta que uma resposta construtiva pode até levar o cliente a atualizar a avaliação. Isso acontece porque o problema foi resolvido, não porque algo foi oferecido pela mudança.
                </p>
                <CalloutBox type="warning" label="Atenção">
                  Oferecer reembolso, crédito ou serviço grátis para o cliente tirar ou mudar uma avaliação negativa é proibido pela política do Google, e a FTC diz que pagar consumidor para mudar ou tirar avaliação negativa verdadeira pode violar o FTC Act. Resolva o problema pelo que ele é; o que o cliente faz com a avaliação depois é decisão dele.
                </CalloutBox>
                <p className="text-[#667085] leading-relaxed mt-4">
                  Denunciar avaliação serve para conteúdo que viola a política do Google, como avaliação de quem nunca foi cliente ou com conflito de interesse, por exemplo de um concorrente. Avaliação que parece injusta não é, só por isso, violação de política, e a resposta melhor é uma resposta pública e calma.
                </p>
              </section>

              {/* Erros */}
              <section id="erros" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Erros Comuns</h2>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1">
                  <li>Pedir só para os clientes que a equipe acha que ficaram felizes</li>
                  <li>Oferecer desconto, vale-presente ou sorteio por avaliação</li>
                  <li>Roteirizar o conteúdo da avaliação com serviço e cidade</li>
                  <li>Pedir na vistoria, com o cliente segurando o celular</li>
                  <li>Funcionário, parente ou sócio avaliando a empresa</li>
                  <li>Mandar o cliente para uma busca genérica em vez do link oficial</li>
                  <li>Ligar bônus da equipe ao número de avaliações</li>
                  <li>Responder avaliação com promoção, ou não responder nada</li>
                  <li>Oferecer reembolso para tirar avaliação negativa</li>
                  <li>Deixar o pedido na memória de alguém em vez de uma etapa do CRM</li>
                </ul>
              </section>

              {/* Resposta final */}
              <section id="resposta-final" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Avaliações no Google: Resposta Final</h2>
                <CalloutBox type="tip" label="Resumo">
                  Mais avaliação no Google vem de pedir para toda obra entregue, na hora certa, pelo link oficial, com um pedido neutro e nada em troca. O Google permite pedir avaliação verdadeira e proíbe incentivo, pedido seletivo, conteúdo roteirizado e avaliação com conflito de interesse. A regra da FTC, em vigor desde 21 de outubro de 2024, soma multa federal ao incentivo ligado ao tom da avaliação.
                </CalloutBox>
                <ol className="list-decimal list-inside space-y-2 text-sm text-[#667085] leading-relaxed pl-1 mt-5">
                  <li>Pegue o link oficial e o QR code no navegador do computador.</li>
                  <li>Peça depois da vistoria final, em toda obra, sem incentivo e sem roteiro.</li>
                  <li>Mande um lembrete e pare por aí.</li>
                  <li>Faça disso uma etapa do CRM com um dono, não um favor de quem lembrar.</li>
                  <li>Responda toda avaliação, curta e específica, sem promoção.</li>
                  <li>Leve a avaliação negativa para o particular para resolver o problema, e denuncie só violação real de política.</li>
                </ol>
                <p className="text-[#667085] leading-relaxed mt-5">
                  Avaliação é uma parte do quadro local. Para as páginas do site que transformam um perfil forte em ligação, veja{' '}
                  <Link href="/br/blog/o-que-todo-site-de-general-contractor-deve-ter" className={linkClass}>o que todo site de general contractor deve ter</Link>, e para o plano completo, o{' '}
                  <Link href="/br/marketing-para-general-contractors" className={linkClass}>guia de marketing para general contractors</Link>.
                </p>
              </section>

              {/* FAQ */}
              <section id="faq" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-6">Perguntas Frequentes</h2>
                {article.faq && <FAQSection items={article.faq} locale="pt-BR" />}
              </section>

              {/* CTA final */}
              <EndArticleCTA
                headline="Monte um Perfil de Avaliações Que Ganha a Ligação"
                body="Ligamos a entrega da obra, o pedido de avaliação e as respostas numa rotina só, dentro da política do Google, e acompanhamos como a visibilidade local vira obra fechada."
                buttonLabel="Agendar uma Avaliação Gratuita de Marketing"
                locale="pt-BR"
              />

              {/* Artigos relacionados */}
              <RelatedArticles articles={relatedArticles} locale="pt-BR" />
            </article>

            {/* ToC desktop */}
            <aside className="hidden lg:block w-56 shrink-0 sticky top-24 self-start" aria-label="Navegação do artigo">
              <TableOfContents items={tocItems} variant="desktop" locale="pt-BR" />
            </aside>
          </div>
        </div>
      </main>
    </>
  )
}
