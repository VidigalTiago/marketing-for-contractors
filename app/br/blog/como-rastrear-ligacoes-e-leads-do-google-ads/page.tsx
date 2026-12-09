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

const SLUG = 'como-rastrear-ligacoes-e-leads-do-google-ads'
const ARTICLE_ID = 'track-calls-and-leads-from-google-ads'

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
  { id: 'o-que-e-rastrear', label: 'O Que Rastrear um Lead Quer Dizer de Verdade', level: 2 as const },
  { id: 'quatro-tipos', label: 'As Quatro Formas de o Google Ads Rastrear Ligações', level: 2 as const },
  { id: 'ligacoes-do-anuncio', label: 'Ligações a partir do anúncio', level: 3 as const },
  { id: 'ligacoes-do-site', label: 'Ligações para o número do site', level: 3 as const },
  { id: 'cliques-no-celular', label: 'Cliques no número pelo celular', level: 3 as const },
  { id: 'ligacoes-importadas', label: 'Conversões de ligação importadas', level: 3 as const },
  { id: 'call-reporting', label: 'Antes de Tudo, Ligue o Call Reporting', level: 2 as const },
  { id: 'duracao-minima', label: 'Como Escolher a Duração Mínima da Ligação', level: 2 as const },
  { id: 'configurar-site', label: 'Rastreando Ligações do Site Sem Quebrar Nada', level: 2 as const },
  { id: 'terceiros', label: 'Se Você Já Usa uma Plataforma de Call Tracking', level: 2 as const },
  { id: 'formularios', label: 'Rastreando Leads de Formulário', level: 2 as const },
  { id: 'contagem', label: 'Contagem: Uma ou Todas', level: 2 as const },
  { id: 'principal-secundaria', label: 'Conversão Principal e Secundária', level: 2 as const },
  { id: 'fechar-o-ciclo', label: 'Fechando o Ciclo: Quais Ligações Viraram Obra', level: 2 as const },
  { id: 'numeros-nao-batem', label: 'Por Que os Números Nunca Batem Exatamente', level: 2 as const },
  { id: 'erros', label: 'Erros Comuns de Rastreamento', level: 2 as const },
  { id: 'resposta-final', label: 'Como Rastrear Ligações e Leads: Resposta Final', level: 2 as const },
  { id: 'faq', label: 'Perguntas Frequentes', level: 2 as const },
]

const breadcrumbs = [
  { label: 'Home', href: '/' },
  { label: 'Blog', href: '/br/blog' },
  { label: 'Como Rastrear Ligações e Leads do Google Ads' },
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
                href="/blog/how-to-track-calls-and-leads-from-google-ads"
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
                  O dono de casa que precisa demolir a cozinha ou levantar uma ampliação raramente preenche um formulário e fica esperando. Muitos simplesmente ligam. Para o general contractor, isso faz do telefone o ponto de conversão mais importante da conta de Google Ads, e também o mais fácil de perder: a ligação toca no escritório, é atendida, vira orçamento, mas nunca chega ao Google Ads como conversão. Para a conta, ela é igualzinha a um clique que não deu em nada.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Esse buraco é uma das primeiras coisas a descartar quando a campanha parece morta, como mostra o artigo sobre{' '}
                  <Link href="/br/blog/por-que-o-google-ads-nao-esta-gerando-leads-para-contractors" className={linkClass}>por que o Google Ads não está gerando leads para contractors</Link>. Aqui o assunto desce um nível: as formas específicas de o Google Ads registrar uma ligação ou um formulário, as configurações que decidem em silêncio o que é contado, e como devolver o resultado real do CRM para o lance aprender com obra fechada, não com ruído.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  Para a estratégia que esse rastreamento sustenta, veja o{' '}
                  <Link href="/br/marketing-para-general-contractors" className={linkClass}>guia de estratégia de marketing para general contractors</Link>. Toda mecânica do Google Ads citada abaixo vem da Central de Ajuda do Google Ads; o que é critério nosso, e não comportamento documentado, está marcado como tal. Os nomes de menu aparecem como na interface em português quando ela existe.
                </p>
              </section>

              {/* O que é rastrear */}
              <section id="o-que-e-rastrear" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">O Que Rastrear um Lead Quer Dizer de Verdade</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  No Google Ads, o lead só existe quando uma ação de conversão o registra e o liga à interação com o anúncio que o gerou. O resto, inclusive a caixa postal lotada e a recepção sem tempo de respirar, é invisível para a conta e, portanto, para o Smart Bidding.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Ajuda pensar no rastreamento em duas metades:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li><strong className="text-[#0A0A0A]">Captura:</strong> registrar que a ligação ou o formulário aconteceu, e de qual anúncio, campanha e palavra-chave veio.</li>
                  <li><strong className="text-[#0A0A0A]">Resultado:</strong> contar ao Google Ads, depois, quais desses contatos viraram lead qualificado, visita agendada ou obra assinada.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed">
                  É comum encontrar conta com alguma versão de captura e nada de resultado. As seções abaixo cobrem as duas metades, começando pela ligação, que é onde mais se perde lead.
                </p>
              </section>

              {/* Quatro tipos */}
              <section id="quatro-tipos" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">As Quatro Formas de o Google Ads Rastrear Ligações</h2>
                <p className="text-[#667085] leading-relaxed mb-6">
                  A Central de Ajuda do Google Ads é direta: existem quatro formas de rastrear conversões de ligação. Cada uma mede um momento diferente, e o contractor normalmente precisa de mais de uma.
                </p>

                <h3 id="ligacoes-do-anuncio" className="text-lg font-bold text-[#0A0A0A] mb-3 scroll-mt-28">Ligações a partir do anúncio</h3>
                <p className="text-[#667085] leading-relaxed mb-6">
                  É quem toca para ligar direto do anúncio só de chamada ou do ativo de chamada ou de local, sem passar pelo site. Você define uma duração mínima, e toda ligação que dura pelo menos isso conta como conversão. Depende do call reporting ligado, que usa os números de encaminhamento do Google. A Central de Ajuda lembra ainda que a ligação feita direto do anúncio só é rastreada quando vem do celular.
                </p>

                <h3 id="ligacoes-do-site" className="text-lg font-bold text-[#0A0A0A] mb-3 scroll-mt-28">Ligações para o número do site</h3>
                <p className="text-[#667085] leading-relaxed mb-6">
                  É o dono de casa que clica no anúncio, lê a página do serviço e liga para o número que está ali. A tag do Google com um snippet de telefone faz um número de encaminhamento do Google substituir dinamicamente o número do site para quem chegou por um anúncio. Quem chegou por outro caminho continua vendo o número normal. Assim como no anúncio, a ligação conta quando passa da duração mínima definida.
                </p>

                <h3 id="cliques-no-celular" className="text-lg font-bold text-[#0A0A0A] mb-3 scroll-mt-28">Cliques no número pelo celular</h3>
                <p className="text-[#667085] leading-relaxed mb-6">
                  Conta os toques num link, imagem ou botão de telefone no site pelo celular. A Central de Ajuda deixa claro que esse recurso rastreia só o clique no número, não a ligação em si. Um toque que termina antes de o telefone tocar conta do mesmo jeito, o que faz deste o sinal mais fraco dos quatro.
                </p>

                <h3 id="ligacoes-importadas" className="text-lg font-bold text-[#0A0A0A] mb-3 scroll-mt-28">Conversões de ligação importadas</h3>
                <p className="text-[#667085] leading-relaxed mb-4">
                  É como você diz ao Google Ads quais ligações rastreadas viraram venda ou outra ação de valor. O número de quem ligou e o resultado ficam no seu sistema, você sobe o arquivo, e o Google cruza com as ligações que os números de encaminhamento dele já tinham registrado. Os detalhes estão na seção sobre fechar o ciclo, mais abaixo.
                </p>
                <CalloutBox type="info" label="O Ponto em Comum">
                  Segundo a Central de Ajuda, rastrear ligação do anúncio, rastrear ligação do site e importar conversão de ligação dependem, os três, do número de encaminhamento do Google. Só o clique no celular funciona sem ele, e é justamente por isso que é o único que não diz se houve conversa de fato.
                </CalloutBox>
              </section>

              {/* Call reporting */}
              <section id="call-reporting" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Antes de Tudo, Ligue o Call Reporting</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  O call reporting (relatório de chamadas) é o botão que coloca os números de encaminhamento do Google nos ativos e anúncios de chamada, e ao ligá-lo a conta ganha uma ação de conversão padrão de ligações do anúncio. A Central de Ajuda lista o que ele registra: duração, horário de início, se a ligação foi completada e o número de quem ligou, nas ligações acima de 15 segundos. O detalhe de cada chamada mostra ainda horário de início e fim, se foi perdida ou atendida, o código de área de quem ligou e o tipo de chamada.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Alguns detalhes pesam para o contractor:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li>O call reporting dos ativos de chamada só funciona na Rede de Pesquisa.</li>
                  <li>O número de encaminhamento tenta usar o mesmo código de área do seu e, se não conseguir, usa um número local ou gratuito.</li>
                  <li>Como o número é do Google, ele pode mudar ou ser reatribuído. Nunca pinte esse número na caminhonete, na placa da obra ou no cartão de visita.</li>
                  <li>Você não paga quando alguém disca o número de encaminhamento à mão.</li>
                  <li>O número de encaminhamento só existe numa lista de países, que inclui os Estados Unidos.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed">
                  O ativo de chamada também pode ter horário, para o número só aparecer quando alguém pode atender. Para o contractor cujo escritório fecha às cinco da tarde, vale fazer isso desde o primeiro dia.
                </p>
              </section>

              {/* Duração mínima */}
              <section id="duracao-minima" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Como Escolher a Duração Mínima da Ligação</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  A duração mínima é a configuração que decide sozinha se uma ligação vira conversão. A Central de Ajuda não dita um número para o seu negócio, então é uma decisão sua, e ela deve sair do seu próprio registro de chamadas, não de um modelo pronto.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Um jeito prático: puxe algumas semanas de detalhes de chamada, ouça ou revise uma amostra e anote quanto tempo leva até um contato real ficar claro (a pessoa descreve o projeto, o endereço, o prazo). Número errado, ligação automática e fornecedor tentando vender alguma coisa costumam acabar rápido. Coloque o limite logo acima de onde essas ligações se concentram.
                </p>
                <CalloutBox type="tip" label="Exemplo Hipotético">
                  Imagine um remodeler que revisa um mês de ligações e percebe que oferta de fornecedor e número errado quase sempre terminam no primeiro meio minuto, enquanto pedido de obra de verdade passa de vários minutos. Um limite logo depois desse primeiro grupo tira a maior parte do lixo sem perder lead real. É um exemplo hipotético, não uma referência do setor; quem decide o número são as suas ligações.
                </CalloutBox>
                <p className="text-[#667085] leading-relaxed mt-4">
                  Duração não é a única opção. O Google também oferece conversões de ligação qualificadas por IA, que leem a ligação atrás de sinal de intenção, como marcar uma visita, assunto explicado em{' '}
                  <Link href="/br/blog/por-que-leads-de-contractors-nao-viram-agendamentos" className={linkClass}>por que leads de contractors não viram agendamentos</Link>.
                </p>
              </section>

              {/* Configurar site */}
              <section id="configurar-site" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Rastreando Ligações do Site Sem Quebrar Nada</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  É no rastreamento de ligação do site que a maior parte das configurações falha sem ninguém perceber, porque ele depende de código em toda página que mostra o número. A Central de Ajuda lista os requisitos: empresa num país elegível, um site que você consegue editar, e a tag do Google com o snippet de telefone em cada página onde o número aparece. O que mais derruba contractor:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li><strong className="text-[#0A0A0A]">Um número por página, no padrão.</strong> A tag JavaScript padrão rastreia um número só por página. Número diferente no topo e no rodapé exige mexer no código.</li>
                  <li><strong className="text-[#0A0A0A]">O Tag Manager quer o formato nacional.</strong> A tag do Google Tag Manager não aceita número em formato internacional, então ele entra sem o sinal de mais.</li>
                  <li><strong className="text-[#0A0A0A]">Número dinâmico pede domínio verificado.</strong> Se outra ferramenta já troca o número na página, o Google não consegue achar o telefone lendo o código do site, e você verifica o domínio: vinculando o Search Console (o recomendado) ou colocando a tag direto no HTML da página. Instalar pelo Tag Manager não verifica o domínio.</li>
                  <li><strong className="text-[#0A0A0A]">Dê tempo.</strong> Pode levar até uma hora para os anúncios ficarem habilitados para essa ação de conversão.</li>
                  <li><strong className="text-[#0A0A0A]">Testar várias vezes pede cookie limpo.</strong> A Central de Ajuda manda apagar o cookie &quot;gwcc&quot; antes de clicar de novo no anúncio a cada teste.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed">
                  Uma ação de conversão de ligação nova pode aparecer como não verificada ou inativa por um tempo. É normal: o status só muda para ativo depois da primeira conversão real ou de um teste que deu certo. O Tag Assistant, aberto pela área de Metas do Google Ads, é o jeito mais rápido de confirmar que a tag está disparando. Se o site ainda não tem o básico de que a ligação depende, como o número visível em toda página de serviço, comece por{' '}
                  <Link href="/br/blog/o-que-todo-site-de-general-contractor-deve-ter" className={linkClass}>o que todo site de general contractor deve ter</Link>.
                </p>
              </section>

              {/* Terceiros */}
              <section id="terceiros" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Se Você Já Usa uma Plataforma de Call Tracking</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Muito contractor já paga um serviço de call tracking que grava as ligações em números próprios. Tudo bem, mas isso muda o caminho do dado até o Google Ads. A importação de conversão de ligação do próprio Google exige número de encaminhamento do Google, e a ligação precisa começar num anúncio só de chamada, num ativo de chamada ou numa ligação pelo site com o rastreamento do Google ligado. A plataforma que usa números próprios se conecta pela integração dela, então a configuração e os limites estão na documentação do fornecedor, não na do Google.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  A regra que mais importa é a da duplicidade. Quando mais de uma ação de conversão rastreia as mesmas ligações, a Central de Ajuda orienta a incluir só uma delas na coluna Conversões. Rodar o rastreamento de ligação do site do Google e uma integração de terceiros lado a lado, as duas como principais, conta cada ligação duas vezes e ensina ao Smart Bidding que as campanhas rendem o dobro do que rendem.
                </p>
              </section>

              {/* Formulários */}
              <section id="formularios" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Rastreando Leads de Formulário</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Formulário é mais simples que ligação, mas tem a sua armadilha. O normal é uma ação de conversão de site que dispara na página de agradecimento ou num evento de envio confirmado, pela tag do Google. A página de agradecimento só pode ser acessível depois de um envio bem sucedido; se alguém consegue cair nela atualizando a página ou por um favorito, cada visita vira um lead.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  Formulário também atrai spam e robô, que inflam a contagem e sujam o sinal de que o lance aprende. A própria orientação do Google sobre lead inválido recomenda reCAPTCHA e validação no servidor. Como separar o prospect real do ruído depois que ele chega está em{' '}
                  <Link href="/br/blog/como-gerar-leads-qualificados-para-contractors" className={linkClass}>como gerar leads qualificados para contractors</Link>.
                </p>
              </section>

              {/* Contagem */}
              <section id="contagem" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Contagem: Uma ou Todas</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Toda ação de conversão tem uma configuração de contagem. &quot;Todas&quot; conta cada conversão depois de um clique no anúncio, e o Google a indica para quem quer acompanhar e melhorar vendas. &quot;Uma&quot; conta só uma conversão por clique, e é a que o Google recomenda para lead, porque normalmente só um lead único por clique tem valor para a empresa.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  O problema está no padrão:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li><strong className="text-[#0A0A0A]">&quot;Uma&quot; já vem marcada em:</strong> ligações do anúncio e ligações para o número do site.</li>
                  <li><strong className="text-[#0A0A0A]">&quot;Todas&quot; já vem marcada em:</strong> ações no site, cliques no número pelo celular e importações.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed">
                  O lead de formulário criado como ação comum de site nasce em &quot;Todas&quot;. O dono de casa que envia duas vezes, ou que liga depois de enviar, pode aparecer como dois ou três leads. Para o contractor, mudar as ações de lead para &quot;Uma&quot; quase sempre é o certo. A mudança só vale daqui para frente; o histórico fica como foi registrado.
                </p>
              </section>

              {/* Principal e secundária */}
              <section id="principal-secundaria" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Conversão Principal e Secundária</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  A coluna Conversões, que é o alvo do Smart Bidding, inclui só as ações de conversão principais. A coluna Todas as conversões inclui as principais e as secundárias. Essa separação é o jeito mais limpo de manter à vista um sinal útil porém fraco, sem deixar que ele dirija o orçamento.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Uma estrutura razoável para contractor (recomendação nossa, não regra do Google):
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li><strong className="text-[#0A0A0A]">Principal:</strong> ligações do anúncio e do site acima da duração mínima, formulário enviado de verdade e, depois, os resultados qualificados ou assinados importados.</li>
                  <li><strong className="text-[#0A0A0A]">Secundária:</strong> clique no número de telefone e qualquer fonte duplicada rastreando as mesmas ligações.</li>
                </ul>

                <InlineCTA
                  headline="Não Tem Certeza de Que Suas Ligações Estão Sendo Contadas?"
                  body="Auditamos cada ação de conversão da sua conta (call reporting, ligação pelo site, formulários, contagem e duplicidade) antes de recomendar qualquer mudança nas campanhas."
                  buttonLabel="Solicitar uma Avaliação Gratuita de Marketing"
                  locale="pt-BR"
                />
              </section>

              {/* Fechar o ciclo */}
              <section id="fechar-o-ciclo" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Fechando o Ciclo: Quais Ligações Viraram Obra</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  A captura avisa o Google que uma conversa aconteceu. Ela não avisa que a conversa era uma ampliação de 90 mil dólares, e não alguém perguntando se você instala calha. É para isso que serve a importação.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Para ligação, o arquivo de importação do Google usa o número de quem ligou, o horário de início da ligação e o nome da conversão, com horário e valor da conversão como opcionais. Algumas regras da Central de Ajuda definem a frequência de envio:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li>Conversões com menos de um dia desde o clique podem ainda não ser registradas, então o Google sugere incluir um dia a mais em cada envio. Duplicadas não são contadas.</li>
                  <li>Conversão importada não pode ser removida depois, então confira o arquivo antes de subir.</li>
                  <li>O diagnóstico de cada envio fica disponível por 90 dias.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Para lead de formulário, o equivalente são as conversões otimizadas para leads, sucessoras da importação de conversões off-line, que mandam dados próprios criptografados do CRM de volta ao Google para o resultado qualificado ou assinado ser atribuído ao anúncio que o gerou.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  Qual resultado devolver é decisão de negócio. Para muito contractor, a visita agendada é o mais útil, porque chega rápido o bastante para treinar o lance; o contrato assinado é a régua da lucratividade. Como transformar esses resultados num número de retorno está em{' '}
                  <Link href="/br/blog/como-calcular-o-roi-de-marketing-para-contractors" className={linkClass}>como calcular o ROI de marketing para contractors</Link>.
                </p>
              </section>

              {/* Números não batem */}
              <section id="numeros-nao-batem" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Por Que os Números Nunca Batem Exatamente</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  A gerente do escritório que anota as ligações num caderno nunca vai bater linha por linha com o relatório do Google Ads, e parte da diferença é de propósito:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li>A ligação aparece no dia em que acontece, mas a conversão de ligação aparece no dia do clique no anúncio.</li>
                  <li>Ligação abaixo da duração mínima aparece no detalhe de chamadas, mas não como conversão.</li>
                  <li>Ligação discada à mão para o número de encaminhamento conta no nível de campanha e grupo de anúncios, mas não no de palavra-chave ou anúncio.</li>
                  <li>Ligação de indicação, de cliente antigo, da caminhonete e da placa da obra nunca passou por anúncio, e nem deveria estar no relatório.</li>
                </ul>
                <CalloutBox type="warning" label="Como É uma Diferença de Verdade">
                  Diferença pequena e explicável é normal. Problema de verdade é uma semana de telefone tocando sem nenhuma conversão de ligação registrada, uma ação de conversão presa em inativa, ou a contagem de leads dobrando de repente depois que alguém instalou uma ferramenta nova. Isso aponta para tag quebrada ou rastreamento duplicado, não para a campanha.
                </CalloutBox>
              </section>

              {/* Erros */}
              <section id="erros" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Erros Comuns de Rastreamento</h2>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1">
                  <li>Rastrear só formulário num negócio em que a maioria dos leads liga</li>
                  <li>Usar o clique no número pelo celular como conversão principal de ligação, no lugar da ligação rastreada com duração mínima</li>
                  <li>Deixar as ações de lead de formulário na contagem padrão &quot;Todas&quot;</li>
                  <li>Contar as mesmas ligações pelo rastreamento do Google e por uma plataforma de terceiros, as duas como principais</li>
                  <li>Imprimir o número de encaminhamento do Google em material off-line, mesmo sabendo que o Google pode reatribuí-lo</li>
                  <li>Mostrar o ativo de chamada fora do horário, mandando a ligação da noite para a caixa postal</li>
                  <li>Página de agradecimento acessível sem enviar o formulário</li>
                  <li>Nunca devolver o resultado qualificado ou assinado, deixando o lance otimizar para qualquer ligação</li>
                </ul>
              </section>

              {/* Resposta final */}
              <section id="resposta-final" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Como Rastrear Ligações e Leads: Resposta Final</h2>
                <CalloutBox type="tip" label="Resumo">
                  Rastreie ligação do anúncio e do site com número de encaminhamento do Google e uma duração mínima que saia do seu próprio registro de chamadas. Rastreie formulário num envio de verdade. Conte lead como &quot;Uma&quot;, deixe sinal fraco como secundário, não conte a mesma ligação duas vezes e devolva o resultado qualificado ou assinado para o lance aprender como é uma obra.
                </CalloutBox>
                <ol className="list-decimal list-inside space-y-2 text-sm text-[#667085] leading-relaxed pl-1 mt-5">
                  <li>Ligue o call reporting e coloque horário nos ativos de chamada.</li>
                  <li>Instale a tag do Google e o snippet de telefone em toda página que mostra o número.</li>
                  <li>Defina a duração mínima a partir de uma revisão das suas ligações reais.</li>
                  <li>Rastreie o formulário num envio confirmado, protegido por reCAPTCHA e validação no servidor.</li>
                  <li>Mude a contagem das ações de lead para &quot;Uma&quot;.</li>
                  <li>Deixe o lead real como principal; clique no número e fonte duplicada como secundários.</li>
                  <li>Importe o resultado das ligações e use conversões otimizadas para leads nos formulários.</li>
                  <li>Confira o status das ações de conversão no Tag Assistant sempre que o site ou as ferramentas de rastreamento mudarem.</li>
                </ol>
                <p className="text-[#667085] leading-relaxed mt-5">
                  Para a estrutura de conta que esse rastreamento alimenta, veja o{' '}
                  <Link href="/br/blog/google-ads-para-general-contractors" className={linkClass}>guia de Google Ads para general contractors</Link>.
                </p>
              </section>

              {/* FAQ */}
              <section id="faq" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-6">Perguntas Frequentes</h2>
                {article.faq && <FAQSection items={article.faq} locale="pt-BR" />}
              </section>

              {/* CTA final */}
              <EndArticleCTA
                headline="Faça Cada Ligação Contar na Sua Conta de Google Ads"
                body="Conectamos call tracking, formulários e o seu CRM para a conta aprender com obra assinada, não com número errado e lead duplicado."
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
