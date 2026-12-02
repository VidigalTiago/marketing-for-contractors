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

const SLUG = 'search-ads-vs-performance-max-para-general-contractors'
const ARTICLE_ID = 'search-ads-vs-performance-max-for-general-contractors'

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
  { id: 'o-que-e-pmax', label: 'O Que É uma Campanha Performance Max?', level: 2 as const },
  { id: 'como-search-difere', label: 'Como uma Campanha de Search Funciona, na Prática', level: 2 as const },
  { id: 'controle-de-palavra-chave', label: 'Controle de Palavra-Chave: Keywords do Search vs Search Themes', level: 2 as const },
  { id: 'como-interagem', label: 'Como Performance Max e Search Interagem na Mesma Conta', level: 2 as const },
  { id: 'visibilidade-de-relatorio', label: 'Visibilidade de Relatório: O Que Você Vê e o Que Não Vê', level: 2 as const },
  { id: 'negativas-seguranca-de-marca', label: 'Palavras-Chave Negativas e Exclusões de Marca no Performance Max', level: 2 as const },
  { id: 'configurar-para-leads', label: 'Configurando o Performance Max para Geração de Leads', level: 2 as const },
  { id: 'contexto-lsa', label: 'Por Que Isso Importa Mais Agora: a Migração do Local Services Ads', level: 2 as const },
  { id: 'quando-usar-search', label: 'Quando Usar uma Campanha de Search', level: 2 as const },
  { id: 'quando-usar-pmax', label: 'Quando Usar o Performance Max', level: 2 as const },
  { id: 'rodar-os-dois', label: 'Rodar os Dois Juntos em Vez de Escolher Um', level: 2 as const },
  { id: 'erros-comuns', label: 'Erros Comuns Nessa Escolha', level: 2 as const },
  { id: 'resposta-final', label: 'Search Ads vs Performance Max: Resposta Final', level: 2 as const },
  { id: 'faq', label: 'Perguntas Frequentes', level: 2 as const },
]

const breadcrumbs = [
  { label: 'Home', href: '/' },
  { label: 'Blog', href: '/br/blog' },
  { label: 'Search Ads vs Performance Max para General Contractors' },
]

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
                href="/blog/search-ads-vs-performance-max-for-general-contractors"
                className="text-xs text-[#667085] border border-[#D0D5DD] px-3 py-1.5 hover:border-[#1565D8] hover:text-[#1565D8] transition-colors"
                hrefLang="en-US"
              >
                EN · Read in English
              </Link>
            )}
          </div>

          {/* ToC mobile */}
          <div className="lg:hidden mb-8">
            <TableOfContents items={tocItems} variant="mobile" />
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
                  Um general contractor abrindo o Google Ads pela primeira vez, ou auditando uma conta que roda campanhas de Search há anos, agora enfrenta uma decisão que praticamente não existia há poucos anos: manter só as campanhas de Search baseadas em palavra-chave, somar o Performance Max a elas, ou deixar o Performance Max assumir por completo. Essa decisão pesa mais em 2026 porque o Google vem migrando o Local Services Ads para dentro do Performance Max, o que significa que um canal do qual muitos contractors já dependem está mudando de forma por debaixo deles.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Essa é uma pergunta diferente da comparação{' '}
                  <Link href="/br/blog/google-ads-vs-local-services-ads-para-contractors" className="text-[#1565D8] underline underline-offset-2 hover:no-underline">Google Ads vs Local Services Ads</Link>, que olha para dois produtos feitos para tipos diferentes de demanda. Search e Performance Max ficam dentro da mesma conta de Google Ads, compartilham faturamento e dado de conversão e, como este artigo explica, não competem de fato pelo mesmo leilão como dois anunciantes separados competiriam.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  Para a estratégia completa em que esses tipos de campanha se encaixam, veja o{' '}
                  <Link href="/br/marketing-para-general-contractors" className="text-[#1565D8] underline underline-offset-2 hover:no-underline">guia de estratégia de marketing para general contractors</Link>.
                </p>
              </section>

              {/* O que é PMax */}
              <section id="o-que-e-pmax" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">O Que É uma Campanha Performance Max?</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  O Performance Max é, nas palavras da própria Central de Ajuda do Google Ads, &quot;um tipo de campanha baseado em metas que permite acessar todo o seu inventário do Google Ads a partir de uma única campanha&quot; (tradução livre), cobrindo de uma vez o inventário de Search, Display, YouTube, Discover, Gmail e Maps.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Em vez de palavra-chave, o anunciante fornece metas de conversão, com uma meta opcional de ROAS ou CPA, ativos criativos (texto, imagem e vídeo), sinais de público para orientar o aprendizado, um orçamento diário e exclusões de marca ou posicionamento por segurança. Os sistemas do Google combinam essas entradas com lance automatizado e montagem criativa para decidir, leilão por leilão, qual inventário e qual combinação de ativos exibir.
                </p>
                <CalloutBox type="info" label="O Que o Google Preenche por Você">
                  O Performance Max cria vídeos automaticamente se nenhum for enviado. Isso é útil para um contractor sem ativo de vídeo, mas também significa menos controle sobre o que representa a marca, a menos que você forneça os próprios.
                </CalloutBox>
              </section>

              {/* Como Search difere */}
              <section id="como-search-difere" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Como uma Campanha de Search Funciona, na Prática</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Uma campanha de Search funciona do jeito contrário. A Central de Ajuda do Google Ads a descreve como feita para o anunciante que quer &quot;escrever anúncios de texto e escolher palavras-chave&quot; (tradução livre) com &quot;segmentação altamente específica&quot; (tradução livre), alcançando &quot;pessoas pesquisando ativamente pelo que você oferece&quot; (tradução livre). O contractor escolhe o tipo de correspondência da palavra-chave, escreve os anúncios, define lance ou estratégia de lance ligada a essas palavras-chave, e vê exatamente qual pesquisa correspondeu, a mecânica coberta em detalhe no{' '}
                  <Link href="/br/blog/melhores-palavras-chave-google-ads-para-general-contractors" className="text-[#1565D8] underline underline-offset-2 hover:no-underline">guia de palavras-chave de Google Ads para general contractors</Link>.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  A troca é alcance. O Search só exibe anúncio para pesquisa que corresponde à lista de palavra-chave da conta, dentro do Google Search e dos sites parceiros de pesquisa. Ele não tem presença em Display, YouTube, Discover, Gmail ou Maps por conta própria.
                </p>
              </section>

              {/* Controle de palavra-chave */}
              <section id="controle-de-palavra-chave" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Controle de Palavra-Chave: Keywords do Search vs Search Themes</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Muitos contractors assumem que o Performance Max não tem equivalente de palavra-chave. Ele tem um bem próximo, chamado search themes, e a distinção importa. Os search themes permitem que o anunciante &quot;indique pesquisas que ele sabe que os clientes estão procurando&quot; (tradução livre), adicionando palavras e frases, até 50 por asset group, que descrevem o que os clientes provavelmente pesquisam.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  A Central de Ajuda do Google Ads é explícita ao dizer que os search themes são &quot;opcionais e complementares às pesquisas e posicionamentos que o Performance Max prevê que vão performar bem com base nos seus ativos, feeds e landing pages&quot; (tradução livre). Eles são um sinal, não um alvo, e carregam &quot;a mesma priorização que suas palavras-chave de correspondência de frase e ampla nas suas campanhas de Search&quot; (tradução livre).
                </p>
                <p className="text-[#667085] leading-relaxed">
                  Um contractor que digita &quot;kitchen remodeling contractor&quot; num search theme está sugerindo uma direção para a IA, não travando uma palavra-chave de correspondência exata como faria numa campanha de Search.
                </p>
              </section>

              {/* Como interagem */}
              <section id="como-interagem" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Como Performance Max e Search Interagem na Mesma Conta</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Rodar os dois não cria uma guerra de lance dentro da mesma conta. Quando uma pesquisa corresponde exatamente, ou é corrigida ortograficamente para, uma palavra-chave de correspondência exata numa campanha de Search, a Central de Ajuda do Google Ads afirma que &quot;uma campanha de Search com uma palavra-chave que corresponde exatamente... será preferida em relação ao Performance Max&quot; (tradução livre). Se nenhuma palavra-chave corresponder exatamente em nenhum tipo de correspondência, a campanha com o Índice de Qualidade do Anúncio (Ad Rank) mais alto é exibida.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  O Google descreve isso como campanhas da mesma conta que &quot;não competem entre si para aumentar os lances&quot; (tradução livre). Na prática, um contractor rodando uma campanha de Search bem construída para &quot;kitchen remodeling contractor [cidade]&quot; mantém essa pesquisa sob controle da campanha de Search mesmo com o Performance Max ativo na mesma conta. O Performance Max completa o espaço mais amplo que a lista de palavra-chave da campanha de Search não cobre.
                </p>
              </section>

              {/* Visibilidade de relatório */}
              <section id="visibilidade-de-relatorio" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Visibilidade de Relatório: O Que Você Vê e o Que Não Vê</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  A diferença prática mais nítida é o que você consegue ver depois. O relatório de search terms de uma campanha de Search mostra toda pesquisa que acionou um anúncio, com atribuição completa a uma palavra-chave específica.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  O Performance Max tem seu próprio relatório de search terms, acessado pelo menu Campanhas ao escolher &quot;Search terms and landing pages for Performance Max&quot;. Ele mostra as pesquisas que acionaram os anúncios do Performance Max, separadas por formato de anúncio, e quais delas converteram, mas exclui explicitamente visitas e vendas em loja física, e o histórico só existe a partir de março de 2023. Para o inventário de Display e Vídeo dentro do Performance Max, não existe nenhum relatório equivalente no nível de pesquisa; a visibilidade ali se limita a relatórios de posicionamento e às ferramentas de exclusão de conteúdo.
                </p>
                <CalloutBox type="warning" label="Leia os Números de Outro Jeito">
                  A Central de Ajuda do Google Ads recomenda priorizar o dado de conversão em vez de clique e impressão ao ler o relatório de search terms do Performance Max, já que algumas conversões são registradas sem clique ou impressão diretamente atribuído, o que pode distorcer CTR e CPM na comparação com o relatório mais limpo e baseado em clique de uma campanha de Search.
                </CalloutBox>
              </section>

              {/* Negativas e segurança de marca */}
              <section id="negativas-seguranca-de-marca" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Palavras-Chave Negativas e Exclusões de Marca no Performance Max</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  O controle sobre para que o anúncio não deve aparecer também funciona diferente. As palavras-chave negativas dentro do Performance Max &quot;se aplicam só ao inventário de Search e Shopping&quot; (tradução livre). Elas não afetam os posicionamentos de Display, YouTube ou Discover na mesma campanha.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Para bloquear o próprio nome da marca especificamente, a Central de Ajuda do Google Ads recomenda exclusões de marca em vez de palavra-chave negativa, porque uma lista de exclusão de marca &quot;bloqueia automaticamente erros de digitação comuns, variações e marcas subsidiárias&quot; (tradução livre), em vez de exigir que cada variação seja digitada à mão, embora, no Performance Max, essas exclusões se apliquem só ao inventário de &quot;Search, Shopping e busca do YouTube&quot; (tradução livre), não a Display ou Discover.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  A Central de Ajuda do Google Ads é direta sobre o uso excessivo de bloqueio por palavra-chave no Performance Max: ela descreve a palavra-chave negativa ali como &quot;um controle altamente restritivo que pode prejudicar o desempenho ao impedir a IA de encontrar tráfego valioso&quot; (tradução livre), reservando-a para &quot;necessidades essenciais de segurança de marca&quot; (tradução livre), não para controle geral de qualidade.
                </p>
              </section>

              {/* Configurar para leads */}
              <section id="configurar-para-leads" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Configurando o Performance Max para Geração de Leads</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  O Performance Max nasceu associado a e-commerce, mas a Central de Ajuda do Google Ads publica orientação específica para metas de geração de leads, as que um general contractor de fato tem. As metas de conversão recomendadas são &quot;Contact&quot;, &quot;Submit Lead Form&quot;, &quot;Book Appointment&quot;, &quot;Sign-up&quot;, &quot;Request Quote&quot;, &quot;Qualified Lead&quot; ou &quot;Converted Lead&quot;, com a orientação de &quot;otimizar para ações de conversão mais profundas no funil sempre que possível&quot; (tradução livre), em vez de uma meta rasa como visualização de página.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Para lance baseado em valor especificamente, o Google recomenda escolher &quot;uma meta de conversão mais próxima de uma venda ou negócio fechado, com pelo menos 15 conversões nos últimos 30 dias&quot; (tradução livre), e alerta que uma campanha precisa de &quot;1 a 2 semanas (ou até 6 semanas para configurações mais complexas ou volume baixo de conversão)&quot; (tradução livre) antes de saber da fase de aprendizado e ser avaliada.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  A qualidade do lead também tem orientação própria: adicionar perguntas de qualificação aos ativos de formulário de lead, adicionar reCAPTCHA e validação no servidor nas landing pages, e revisar relatórios de posicionamento para excluir site ou app irrelevante e adicionar pesquisa irrelevante como palavra-chave negativa, para &quot;filtrar tráfego indesejado e melhorar a qualidade do lead&quot; (tradução livre). Essa é a mesma disciplina que uma campanha de Search bem administrada já exige.
                </p>

                <InlineCTA
                  headline="Não Sabe Qual Tipo de Campanha Cabe na Sua Conta?"
                  body="Revisamos sua configuração atual de Search e Local Services Ads, seu volume de conversão e a qualidade dos seus leads antes de recomendar se o Performance Max merece lugar na sua conta."
                  buttonLabel="Solicitar uma Avaliação Gratuita de Marketing"
                />
              </section>

              {/* Contexto LSA */}
              <section id="contexto-lsa" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Por Que Isso Importa Mais Agora: a Migração do Local Services Ads</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Essa decisão pesa mais para contractors especificamente por causa de uma migração separada já em andamento. O Google vem movendo o Local Services Ads do seu próprio produto independente para dentro do Google Ads, onde agora roda como uma campanha Performance Max construída em torno de uma meta de pagamento por lead, começando em agosto de 2026 para categorias selecionadas de serviços residenciais e com loja física nos Estados Unidos, se expandindo para negócios com área de atuação no fim de 2026 e chegando a contas fora dos EUA e às categorias restantes em 2027.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  Um contractor que nunca construiu uma campanha Performance Max convencional de propósito pode já estar rodando uma, através do que antes era o anúncio de Local Services Ads dele. Isso torna entender como o Performance Max de fato funciona (os sinais de palavra-chave, os limites de relatório, a interação com o Search) relevante mesmo sem lançar nada novo. Para a comparação completa das duas fontes de lead, veja o{' '}
                  <Link href="/br/blog/google-ads-vs-local-services-ads-para-contractors" className="text-[#1565D8] underline underline-offset-2 hover:no-underline">guia de Google Ads vs Local Services Ads</Link>.
                </p>
              </section>

              {/* Quando usar Search */}
              <section id="quando-usar-search" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Quando Usar uma Campanha de Search</h2>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1">
                  <li>Controle exato de palavra-chave por serviço mais localização, como dar lance especificamente em &quot;bathroom remodeling contractor [cidade]&quot; em vez de deixar um sinal guiar o tráfego</li>
                  <li>Atribuição completa no nível de search term para cada dólar gasto, sem brecha de visibilidade</li>
                  <li>Histórico de conta concentrado em um ou dois serviços, com dado de performance já limpo para otimizar</li>
                  <li>Área de atuação pequena e bem definida, onde os tipos de correspondência de palavra-chave já cobrem as pesquisas relevantes</li>
                  <li>Necessidade de aplicar palavra-chave negativa em todo tipo de inventário que a campanha toca, não só Search e Shopping</li>
                </ul>
              </section>

              {/* Quando usar PMax */}
              <section id="quando-usar-pmax" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Quando Usar o Performance Max</h2>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1">
                  <li>Alcance além do que a lista de palavra-chave do Search já cobre (Display, YouTube, Discover, Gmail e Maps) sem construir uma campanha separada para cada um</li>
                  <li>Pouco tempo disponível para administrar tipo de correspondência, lance e variação de anúncio no dia a dia</li>
                  <li>Volume de conversão suficiente para o Smart Bidding aprender: a orientação mínima do próprio Google é 15 conversões em 30 dias para lance baseado em valor</li>
                  <li>Ativo criativo já disponível (foto, logo, vídeo curto) para alimentar os asset groups com material real em vez de depender da geração automática</li>
                  <li>Presença em Local Services Ads que está migrando para essa estrutura, independentemente de o contractor escolher isso diretamente</li>
                </ul>
              </section>

              {/* Rodar os dois */}
              <section id="rodar-os-dois" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Rodar os Dois Juntos em Vez de Escolher Um</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  A própria documentação do Google apresenta Search e Performance Max como feitos para se complementar, não como uma escolha entre um ou outro. A regra de preferência por correspondência exata descrita antes existe justamente para que uma campanha de Search bem construída não seja substituída pelo Performance Max nas suas melhores palavras-chave, de maior intenção.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  Um padrão prático para um general contractor é manter campanhas de Search bem construídas para o punhado de temas de palavra-chave de maior intenção e maior valor que o negócio já sabe que convertem, enquanto roda o Performance Max para o resto: alcance mais amplo, posicionamentos de YouTube e Discover que um contractor de outra forma nunca tocaria, e, agora, o inventário de Local Services Ads migrado para lá. Escolher as mesmas metas de conversão nos dois, como a Central de Ajuda do Google Ads recomenda, mantém os sinais que alimentam a otimização da conta consistentes, em vez de puxarem para direções diferentes.
                </p>
              </section>

              {/* Erros comuns */}
              <section id="erros-comuns" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Erros Comuns Nessa Escolha</h2>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1">
                  <li>Assumir que search themes no Performance Max funcionam como palavra-chave de correspondência exata numa campanha de Search</li>
                  <li>Pausar uma campanha de Search que está performando bem no instante em que o Performance Max é lançado, em vez de deixar a regra de preferência por correspondência exata fazer os dois coexistirem</li>
                  <li>Esperar que o relatório de search terms do Performance Max mostre o mesmo nível de detalhe do relatório de uma campanha de Search</li>
                  <li>Aplicar palavra-chave negativa dentro do Performance Max e assumir que ela também bloqueia posicionamento de Display, YouTube ou Discover</li>
                  <li>Lançar o Performance Max para geração de leads com uma meta de conversão rasa em vez de uma ação mais profunda no funil, como Submit Lead Form ou Qualified Lead</li>
                  <li>Avaliar o desempenho de uma campanha Performance Max nova na primeira ou segunda semana, antes de ela saber da fase de aprendizado</li>
                  <li>Não revisar relatório de posicionamento e de search terms, assumindo que automatizado significa sem manutenção nenhuma</li>
                  <li>Não perceber que um anúncio de Local Services Ads já existente se tornou uma campanha Performance Max por conta da migração</li>
                </ul>
              </section>

              {/* Resposta final */}
              <section id="resposta-final" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Search Ads vs Performance Max: Resposta Final</h2>
                <CalloutBox type="tip" label="Resumo">
                  O Search dá ao contractor controle preciso sobre um conjunto definido de palavras-chave e visibilidade completa de toda pesquisa que gastou dinheiro. O Performance Max troca parte desse controle e dessa visibilidade por alcance num inventário que o Search não toca por conta própria, lance automatizado e, segundo a própria orientação do Google, a estrutura pela qual o tráfego migrado do Local Services Ads agora passa de qualquer jeito.
                </CalloutBox>
                <ol className="list-decimal list-inside space-y-2 text-sm text-[#667085] leading-relaxed pl-1 mt-5">
                  <li>Use campanhas de Search para os temas de palavra-chave específicos e comprovados que o negócio já sabe que convertem.</li>
                  <li>Adicione search themes aos asset groups do Performance Max como sinal, não como substituto de uma lista de palavra-chave.</li>
                  <li>Espere que a regra de preferência por correspondência exata proteja as melhores palavras-chave de uma campanha de Search bem construída mesmo com o Performance Max ativo.</li>
                  <li>Revise o relatório de search terms e o de posicionamento do Performance Max com uma rotina, do mesmo jeito que o search terms de uma campanha de Search é revisado.</li>
                  <li>Use palavra-chave negativa no nível da conta e exclusão de marca de forma deliberada, sabendo que cada uma cobre só certos tipos de inventário.</li>
                  <li>Escolha uma meta de conversão de geração de lead mais profunda no funil, não uma rasa, antes de avaliar o desempenho do Performance Max.</li>
                  <li>Dê a uma campanha Performance Max nova de 1 a 6 semanas antes de avaliá-la, conforme a própria orientação do Google sobre a fase de aprendizado.</li>
                  <li>Trate a migração do Local Services Ads como motivo para entender o Performance Max agora, mesmo sem lançar nada novo de propósito ainda.</li>
                </ol>
                <p className="text-[#667085] leading-relaxed mt-5">
                  Para como uma conta de Search deve ser estruturada desde o início, veja o{' '}
                  <Link href="/br/blog/google-ads-para-general-contractors" className="text-[#1565D8] underline underline-offset-2 hover:no-underline">guia de Google Ads para general contractors</Link>. Para o lado do orçamento dessa decisão, veja{' '}
                  <Link href="/br/blog/orcamento-de-google-ads-para-general-contractors" className="text-[#1565D8] underline underline-offset-2 hover:no-underline">quanto general contractors devem investir em Google Ads</Link>.
                </p>
              </section>

              {/* FAQ */}
              <section id="faq" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-6">Perguntas Frequentes</h2>
                {article.faq && <FAQSection items={article.faq} />}
              </section>

              {/* CTA final */}
              <EndArticleCTA
                headline="Construa a Combinação Certa de Campanhas para Sua Conta"
                body="Auditamos Search, Local Services Ads e Performance Max juntos (controle de palavra-chave, brecha de relatório e qualidade de lead) antes de recomendar o que de fato pertence à sua conta."
                buttonLabel="Agendar uma Avaliação Gratuita de Marketing"
              />

              {/* Artigos relacionados */}
              <RelatedArticles articles={relatedArticles} locale="pt-BR" />
            </article>

            {/* ToC desktop */}
            <aside className="hidden lg:block w-56 shrink-0 sticky top-24 self-start" aria-label="Navegação do artigo">
              <TableOfContents items={tocItems} variant="desktop" />
            </aside>
          </div>
        </div>
      </main>
    </>
  )
}
