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

const SLUG = 'google-local-services-ads-para-general-contractors'
const ARTICLE_ID = 'local-services-ads-for-general-contractors'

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
  { id: 'o-que-e-lsa', label: 'O Que o Local Services Ads É Hoje', level: 2 as const },
  { id: 'migracao', label: 'A Mudança para Dentro do Google Ads', level: 2 as const },
  { id: 'o-que-continua', label: 'O que continua igual', level: 3 as const },
  { id: 'o-que-muda', label: 'O que muda', level: 3 as const },
  { id: 'verificacao', label: 'Como Passar na Verificação', level: 2 as const },
  { id: 'o-que-voce-paga', label: 'O Que Você Paga (e o Que Não Paga)', level: 2 as const },
  { id: 'ranqueamento', label: 'Como o Local Services Ads Ranqueia', level: 2 as const },
  { id: 'tempo-de-resposta', label: 'Atender Rápido Faz Parte do Leilão', level: 2 as const },
  { id: 'creditos', label: 'O Crédito Automático Substituiu a Contestação', level: 2 as const },
  { id: 'area-e-servicos', label: 'Área de Atendimento e Tipos de Serviço', level: 2 as const },
  { id: 'orcamento-e-lance', label: 'Orçamento e Lance Depois da Migração', level: 2 as const },
  { id: 'crm', label: 'Como Registrar o Lead do LSA no CRM', level: 2 as const },
  { id: 'quando-vale', label: 'Onde o LSA Entra para um General Contractor', level: 2 as const },
  { id: 'erros', label: 'Erros Comuns', level: 2 as const },
  { id: 'resposta-final', label: 'Local Services Ads: Resposta Final', level: 2 as const },
  { id: 'faq', label: 'Perguntas Frequentes', level: 2 as const },
]

const breadcrumbs = [
  { label: 'Home', href: '/' },
  { label: 'Blog', href: '/br/blog' },
  { label: 'Google Local Services Ads para General Contractors' },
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
                href="/blog/google-local-services-ads-for-general-contractors"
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
                  O Local Services Ads aparece no topo de muita busca de serviço residencial nos Estados Unidos: uma fileira de empresas com nome, nota em estrelas, selo de verificação e um botão para ligar ou mandar mensagem. Para o general contractor, a atração é direta. Você paga quando o dono da casa entra em contato de fato, não quando alguém clica.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  A comparação com a campanha tradicional de Pesquisa já está em{' '}
                  <Link href="/br/blog/google-ads-vs-local-services-ads-para-contractors" className={linkClass}>Google Ads vs Local Services Ads para contractors</Link>. Este artigo é o manual de operação do próprio Local Services: como funciona a verificação, pelo que você é cobrado, como os anúncios ranqueiam, o que aconteceu com a contestação de lead e o que muda agora que o Google está levando o Local Services para dentro da interface principal do Google Ads.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  Para a estratégia como um todo, veja o{' '}
                  <Link href="/br/marketing-para-general-contractors" className={linkClass}>guia de estratégia de marketing para general contractors</Link>. Toda mecânica citada abaixo vem da Central de Ajuda do Local Services e da Central de Ajuda do Google Ads. Onde o painel antigo do Local Services e a versão nova no Google Ads funcionam diferente, dizemos de qual estamos falando. O que é critério nosso, e não comportamento documentado, está marcado. Os nomes de recurso ficam como o mercado americano usa, porque é assim que eles aparecem na conta.
                </p>
              </section>

              {/* O que é LSA */}
              <section id="o-que-e-lsa" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">O Que o Local Services Ads É Hoje</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  O Local Services Ads é um formato de pagamento por lead para negócio de serviço local. Segundo a Central de Ajuda do Google Ads, você paga quando o cliente em potencial inicia contato direto pelo anúncio, por ligação, mensagem ou agendamento, e os cliques comuns no anúncio são gratuitos.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Três características separam ele de uma campanha de Pesquisa:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li><strong className="text-[#0A0A0A]">Sem palavra-chave.</strong> Você escolhe categorias de serviço, tipos de trabalho e área de atendimento. O Google decide quais buscas combinam.</li>
                  <li><strong className="text-[#0A0A0A]">Verificação antes de tudo.</strong> A empresa passa por uma triagem antes de o anúncio rodar, e o selo no anúncio mostra isso.</li>
                  <li><strong className="text-[#0A0A0A]">Qualidade do perfil pesa.</strong> Avaliações, tempo de resposta, fotos e verificações concluídas entram no ranqueamento, não só o lance.</li>
                </ul>
                <CalloutBox type="warning" label="Confira a Disponibilidade Primeiro">
                  As categorias e regiões que podem rodar Local Services Ads variam, e o Google muda a cobertura com o tempo. Confirme na sua própria conta que a sua categoria e a sua área estão disponíveis antes de planejar orçamento em cima disso.
                </CalloutBox>
              </section>

              {/* Migração */}
              <section id="migracao" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">A Mudança para Dentro do Google Ads</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  A maior mudança do Local Services em anos é que ele deixou de ter painel próprio. A Central de Ajuda do Google Ads explica que as campanhas existentes estão sendo migradas para o Google Ads como campanhas Performance Max com meta de pagamento por lead, em fases:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li><strong className="text-[#0A0A0A]">Agosto de 2026:</strong> anunciantes selecionados de serviço residencial e de loja física nos Estados Unidos (a lista inclui ofícios como encanamento, HVAC, elétrica e telhado).</li>
                  <li><strong className="text-[#0A0A0A]">Fim de 2026:</strong> empresas que atendem por área, sem loja física, e contas com lance ou agendamento personalizado.</li>
                  <li><strong className="text-[#0A0A0A]">2027:</strong> contas fora dos Estados Unidos e todas as categorias que não migraram em 2026.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed mb-6">
                  A maioria dos general contractors trabalha no imóvel do cliente, não numa loja, então muitos vão cair nas fases finais. O Google manda um e-mail 14 dias antes da data de migração da conta e pede para contar com até duas semanas para o processo se completar.
                </p>

                <h3 id="o-que-continua" className="text-lg font-bold text-[#0A0A0A] mb-3 scroll-mt-28">O que continua igual</h3>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-6">
                  <li>Você continua pagando só por lead válido (ligação e mensagem, por exemplo), não por clique.</li>
                  <li>Os anúncios seguem aparecendo na Pesquisa e no Maps do Google, nas mesmas posições de antes.</li>
                  <li>A campanha continua sem palavra-chave.</li>
                  <li>O selo de verificação passa para o Google Ads automaticamente.</li>
                </ul>

                <h3 id="o-que-muda" className="text-lg font-bold text-[#0A0A0A] mb-3 scroll-mt-28">O que muda</h3>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li><strong className="text-[#0A0A0A]">Onde você gerencia:</strong> dentro do Google Ads, com orçamento, lance, locais e tipos de serviço em Configurações.</li>
                  <li><strong className="text-[#0A0A0A]">Orçamento vira diário:</strong> a média histórica do orçamento semanal é dividida por 7, e o gasto do mês não passa da média diária vezes 30,4.</li>
                  <li><strong className="text-[#0A0A0A]">Lance manual acaba:</strong> definir um custo máximo por lead deixa de ser possível, e as metas separadas por vertical viram um único CPA desejado no nível da campanha.</li>
                  <li><strong className="text-[#0A0A0A]">Contestação manual acaba:</strong> a Central de Ajuda do Google Ads diz que a contestação manual de lead não é mais aceita.</li>
                  <li><strong className="text-[#0A0A0A]">Configuração separada do Perfil da Empresa:</strong> área de atendimento, programação do anúncio e categorias passam a funcionar independentes do Perfil da Empresa no Google depois da migração, enquanto nome, endereço e horário continuam sincronizando do perfil para a campanha.</li>
                  <li><strong className="text-[#0A0A0A]">Destaque do BBB acaba:</strong> o Google sugere escolher pelo menos 6 outros destaques no lugar.</li>
                  <li><strong className="text-[#0A0A0A]">Relatórios antigos não vêm junto:</strong> baixe o histórico de desempenho antes da migração. Leads, mensagens e gravações de ligação antigas são transferidos.</li>
                </ul>
                <CalloutBox type="tip" label="Antes da Sua Data de Migração">
                  Baixe os relatórios antigos, anote o orçamento semanal e os lances atuais por categoria, e registre a área de atendimento e os tipos de serviço. Depois da mudança, essas configurações moram no Google Ads e não acompanham mais o que você altera no Perfil da Empresa.
                </CalloutBox>
              </section>

              {/* Verificação */}
              <section id="verificacao" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Como Passar na Verificação</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  As páginas atuais do Google chamam o selo de &quot;Google Verified&quot; (material mais antigo fala em Google Guaranteed). A Central de Ajuda do Local Services diz que a triagem varia conforme a categoria e a região, e pode incluir verificação de antecedentes, registro da empresa, seguro e licença. Para um contractor nos Estados Unidos, as peças são estas:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li><strong className="text-[#0A0A0A]">Antecedentes criminais:</strong> todos os donos da empresa precisam passar. Nas categorias em que se aplica, todo profissional que executa o serviço na casa do cliente também, inclusive subcontratados. Escritório e atendimento ficam de fora, não há consulta de crédito, e o Google diz que a empresa não paga pela verificação.</li>
                  <li><strong className="text-[#0A0A0A]">Registro da empresa:</strong> feito com o número D-U-N-S da Dun &amp; Bradstreet. Pedir esse número pode levar até 30 dias, então comece cedo.</li>
                  <li><strong className="text-[#0A0A0A]">Seguro:</strong> o certificado de seguro (COI), com número da apólice e validade de pelo menos 14 dias depois do envio. A cobertura mínima varia por categoria e região.</li>
                  <li><strong className="text-[#0A0A0A]">Licenças:</strong> o Google confere a licença estadual na base do estado, e a empresa também precisa confirmar as licenças do condado e da cidade.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Nos Estados Unidos existe ainda um fluxo por nível de risco, em que a empresa pode receber o selo rápido e depois tem 14 dias para concluir etapas extras. Deixar de fazer essas revisões pode custar o selo, a pausa dos anúncios ou a suspensão da conta. Quem é reprovado na verificação de antecedentes espera 30 dias para tentar de novo, e 180 dias depois de uma segunda negativa.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  Para contas já migradas, a Central de Ajuda do Google Ads diz que a reverificação de seguro e licença deixa de ser exigida. Some uma tarefa recorrente, mas nada muda no que o seu estado exige de você como contractor licenciado.
                </p>
              </section>

              {/* O que você paga */}
              <section id="o-que-voce-paga" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">O Que Você Paga (e o Que Não Paga)</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  A Central de Ajuda do Google Ads lista o que conta como lead válido, cobrado, numa campanha de pagamento por lead:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li>Ligação atendida, ou retorno em que você fala com o cliente</li>
                  <li>Ligação perdida em horário comercial em que a pessoa fica na linha por mais de 20 segundos</li>
                  <li>Mensagem de texto ou e-mail</li>
                  <li>Mensagem de voz</li>
                  <li>Pedido de agendamento (só Estados Unidos e Canadá)</li>
                </ul>
                <p className="text-[#667085] leading-relaxed mb-4">
                  E o que não é cobrado:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li>Spam e contato duplicado, filtrados automaticamente</li>
                  <li>Quem cai no menu eletrônico e desliga sem apertar nenhuma tecla</li>
                  <li>Novo contato do mesmo telefone ou e-mail dentro de 15 dias de uma interação</li>
                  <li>Ligação perdida fora da programação do anúncio ou do horário comercial</li>
                </ul>
                <p className="text-[#667085] leading-relaxed">
                  Releia o segundo item da primeira lista. A ligação perdida em horário comercial pode ser lead pago. Para o contractor cujo telefone toca sem ninguém atender enquanto o dono está na obra, é dinheiro gasto com um dono de casa que talvez já esteja ligando para o próximo da lista.
                </p>
              </section>

              {/* Ranqueamento */}
              <section id="ranqueamento" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Como o Local Services Ads Ranqueia</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  A Central de Ajuda do Local Services descreve o ranqueamento como um leilão que leva em conta o lance e a qualidade geral do perfil. Os fatores citados:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li><strong className="text-[#0A0A0A]">Qualidade do perfil:</strong> nota, número de avaliações, tempo médio de resposta, uso de fotos de boa qualidade e as verificações concluídas.</li>
                  <li><strong className="text-[#0A0A0A]">Chance de gerar lead:</strong> o quanto você atende (ligação perdida pode pesar contra), a relevância da empresa para a busca e se os leads por mensagem e agendamento estão ligados.</li>
                  <li><strong className="text-[#0A0A0A]">Lance:</strong> quanto você aceita pagar por lead.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed mb-4">
                  O Google acrescenta que perfis de qualidade maior, inclusive os com fotos, podem ranquear melhor e pagar menos por lead. Se a empresa tem vários endereços atendendo a mesma área, só o anúncio mais bem ranqueado aparece.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  Avaliação é o fator que o contractor consegue mexer mais rápido, e ela vem do Perfil da Empresa no Google. Como conseguir avaliações sem cruzar a linha do Google sobre incentivo está em{' '}
                  <Link href="/br/blog/seo-local-para-general-contractors" className={linkClass}>SEO local para general contractors</Link>.
                </p>

                <InlineCTA
                  headline="Rodando Local Services Ads Sem Saber Quais Leads Viraram Obra?"
                  body="Conectamos Local Services, Pesquisa e o seu CRM para você ver o custo por orçamento agendado e por obra fechada em cada canal, e preparamos a conta para a mudança para o Google Ads."
                  buttonLabel="Solicitar uma Avaliação Gratuita de Marketing"
                  locale="pt-BR"
                />
              </section>

              {/* Tempo de resposta */}
              <section id="tempo-de-resposta" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Atender Rápido Faz Parte do Leilão</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Na maior parte das plataformas de anúncio, demorar para retornar custa só o lead. No Local Services, pode custar posição também. A Central de Ajuda do Local Services orienta responder ao lead assim que ele chega e diz que um tempo de resposta rápido e constante pode melhorar o ranqueamento do anúncio.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Alguns detalhes documentados que vale saber:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li>A estimativa de tempo de resposta aparece quando você tem 2 ou mais leads por mensagem nos últimos 90 dias, e vai de alguns minutos a um dia.</li>
                  <li>Ela é uma média ponderada dentro do seu horário comercial; sem horário definido, contam os leads recebidos entre 7h e 21h.</li>
                  <li>Nos Estados Unidos e no Canadá, as ligações recebidas pelo número de encaminhamento do Google são gravadas, e o cliente ouve que a ligação vem do Google.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed">
                  Defina um horário comercial que bata com quando alguém realmente atende, e combine antes quem pega o telefone durante o dia. O problema maior, de lead que nunca vira visita, está em{' '}
                  <Link href="/br/blog/por-que-leads-de-contractors-nao-viram-agendamentos" className={linkClass}>por que leads de contractors não viram agendamentos</Link>.
                </p>
              </section>

              {/* Créditos */}
              <section id="creditos" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">O Crédito Automático Substituiu a Contestação</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Muito conselho antigo sobre Local Services manda contestar todo lead ruim. Esse conselho venceu. Depois da migração a contestação manual deixa de existir, e a Central de Ajuda do Google Ads diz que o Google avalia a qualidade do lead continuamente durante 30 dias, creditando sozinho o lead considerado de baixa qualidade, duplicado ou inválido. O status do lead aparece como Cobrado, Não cobrado, Em análise ou Creditado.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  A Central de Ajuda do Local Services traz dois limites que pesam para o contractor:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li>O Google não dá mais crédito para lead de &quot;tipo de serviço não atendido&quot; nem de &quot;região não atendida&quot;.</li>
                  <li>Na maioria dos casos o crédito entra no saldo em até 30 dias, e a cobrança original continua aparecendo na fatura.</li>
                </ul>
                <CalloutBox type="warning" label="A Consequência na Prática">
                  Se o dono da casa liga por um serviço que você não faz, ou de uma cidade que você não atende, o Google não credita. A única proteção é acertar os tipos de serviço e a área de atendimento antes de o lead chegar.
                </CalloutBox>
              </section>

              {/* Área e serviços */}
              <section id="area-e-servicos" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Área de Atendimento e Tipos de Serviço</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Como lead fora do escopo ou fora da área não é creditado, essas configurações são o principal controle de qualidade de lead que você tem. Recomendação nossa, não regra do Google:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li>Desligue todo tipo de serviço que você não orçaria. O general contractor que só pega reforma e ampliação não deve deixar ligados os pequenos reparos só porque eles estão disponíveis.</li>
                  <li>Desenhe a área em volta de onde você quer de fato mandar a equipe, não no maior raio que a plataforma permite.</li>
                  <li>Depois da migração, revise essas configurações direto no Google Ads, porque elas não acompanham mais o Perfil da Empresa.</li>
                  <li>Use o retorno sobre o lead dentro da plataforma para marcar o que não interessa, dando ao sistema um sinal do que você não quer.</li>
                </ul>
              </section>

              {/* Orçamento e lance */}
              <section id="orcamento-e-lance" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Orçamento e Lance Depois da Migração</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  No painel antigo, o lance era o máximo que você aceitava pagar por lead, e o orçamento era semanal. No Google Ads, a campanha de pagamento por lead começa em Maximizar conversões, o orçamento semanal vira média diária e você pode definir um único CPA desejado para a campanha. Para manter lances diferentes por tipo de trabalho, o Google diz que é preciso ter campanhas separadas.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Duas observações práticas, da nossa gestão de contas e não da documentação do Google:
                </p>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1 mb-4">
                  <li>Ao ler relatório de gasto, lembre que um orçamento semanal mostrado como valor diário parece pequeno. Compare na mesma base antes de concluir que o orçamento mudou.</li>
                  <li>Um CPA desejado muito abaixo do que o lead custa na sua região costuma travar a entrega em vez de baratear o lead. Parta do custo real por lead recente e ajuste aos poucos.</li>
                </ul>
                <p className="text-[#667085] leading-relaxed">
                  Como o Performance Max difere da campanha clássica de Pesquisa, e onde cada um entra, está em{' '}
                  <Link href="/br/blog/search-ads-vs-performance-max-para-general-contractors" className={linkClass}>Search Ads vs Performance Max para general contractors</Link>.
                </p>
              </section>

              {/* CRM */}
              <section id="crm" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Como Registrar o Lead do LSA no CRM</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  O lead do Local Services chega quase sempre por telefone, e ligação é o lead mais fácil de registrar com a origem errada. O dono da casa que achou você pelo anúncio e ligou no número de encaminhamento muitas vezes entra no CRM como &quot;telefone&quot; ou &quot;indicação&quot;, e o canal que trouxe a obra nunca leva o crédito.
                </p>
                <p className="text-[#667085] leading-relaxed mb-4">
                  Crie uma origem própria para o Local Services no CRM e, quando entrar uma ligação, confira o número de quem ligou na lista de leads da plataforma antes de escolher a origem. Depois compare os canais pelo que importa: custo por orçamento agendado e custo por obra fechada, não custo por lead.
                </p>
                <CalloutBox type="tip" label="Exemplo Hipotético">
                  Imagine que o Local Services traga leads mais baratos que a Pesquisa, mas quase todos de serviço pequeno, enquanto a Pesquisa traz menos leads, mais caros, entre eles as reformas grandes. Pelo custo por lead, o Local Services ganha. Pelo lucro bruto por dólar investido, a resposta pode se inverter. É um exemplo hipotético, não uma referência do setor; só os dados do seu CRM decidem.
                </CalloutBox>
                <p className="text-[#667085] leading-relaxed mt-4">
                  O rastreamento do lado da Pesquisa está em{' '}
                  <Link href="/br/blog/como-rastrear-ligacoes-e-leads-do-google-ads" className={linkClass}>como rastrear ligações e leads do Google Ads</Link>.
                </p>
              </section>

              {/* Quando vale */}
              <section id="quando-vale" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Onde o LSA Entra para um General Contractor</h2>
                <p className="text-[#667085] leading-relaxed mb-4">
                  O Local Services costuma servir ao contractor que atende rápido, tem uma boa base de avaliações e quer o dono de casa que está pronto para conversar agora. Ele dá menos controle que a campanha de Pesquisa: sem palavra-chave, sem landing page, sem texto de anúncio para testar. Para obra especializada ou de valor muito alto, a campanha de Pesquisa montada em cima de buscas específicas e de uma landing page forte costuma dar mais espaço para filtrar.
                </p>
                <p className="text-[#667085] leading-relaxed">
                  Muito contractor roda os dois e deixa o CRM decidir a divisão. O Local Services também é diferente dos marketplaces em que o mesmo pedido é dividido entre vários profissionais: a política do Google proíbe o anunciante de vender ou repassar lead para outra empresa, como explicado em{' '}
                  <Link href="/br/blog/angi-leads-vs-google-ads-para-contractors" className={linkClass}>Angi Leads vs Google Ads para contractors</Link>.
                </p>
              </section>

              {/* Erros */}
              <section id="erros" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Erros Comuns</h2>
                <ul className="space-y-2 text-sm text-[#667085] leading-relaxed list-disc list-inside pl-1">
                  <li>Deixar ligado tipo de serviço que você nunca orça e esperar crédito por esse lead</li>
                  <li>Desenhar uma área maior do que a equipe aceita dirigir</li>
                  <li>Horário comercial que não bate com quando alguém atende, fazendo ligação perdida virar lead pago e derrubar o tempo de resposta</li>
                  <li>Planejar contestar lead ruim depois da migração, quando a contestação manual já não existe</li>
                  <li>Não baixar os relatórios antigos antes da migração</li>
                  <li>Mudar a área no Perfil da Empresa e achar que a campanha migrada acompanha</li>
                  <li>Registrar ligação do Local Services no CRM como &quot;telefone&quot; ou &quot;indicação&quot;</li>
                  <li>Comparar Local Services com Pesquisa por custo por lead, e não por custo por obra fechada</li>
                  <li>Começar o D-U-N-S e a verificação de antecedentes na semana em que você quer o anúncio no ar</li>
                </ul>
              </section>

              {/* Resposta final */}
              <section id="resposta-final" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-4">Local Services Ads: Resposta Final</h2>
                <CalloutBox type="tip" label="Resumo">
                  O Local Services Ads cobra por contato válido, ranqueia por lance, qualidade do perfil e tempo de resposta, e está indo para dentro do Google Ads como Performance Max com meta de pagamento por lead. Depois da mudança, a contestação acaba, o orçamento vira diário e o lance manual dá lugar ao Maximizar conversões com CPA desejado opcional. Os controles que você tem de verdade são verificação, avaliações, velocidade de atendimento, tipos de serviço e área.
                </CalloutBox>
                <ol className="list-decimal list-inside space-y-2 text-sm text-[#667085] leading-relaxed pl-1 mt-5">
                  <li>Confirme na conta que a sua categoria e a sua área estão disponíveis.</li>
                  <li>Comece a verificação cedo: número D-U-N-S, antecedentes dos donos e da equipe, certificado de seguro, licenças.</li>
                  <li>Desligue os tipos de serviço que você não orça e ajuste a área a onde você trabalha.</li>
                  <li>Coloque como horário comercial o período em que alguém atende, e atenda rápido.</li>
                  <li>Construa avaliações pelo Perfil da Empresa no Google e suba fotos boas.</li>
                  <li>Antes da data de migração, baixe os relatórios antigos e anote as configurações atuais.</li>
                  <li>Dê ao Local Services uma origem própria no CRM e compare os canais por obra fechada.</li>
                </ol>
              </section>

              {/* FAQ */}
              <section id="faq" className="mb-10 scroll-mt-28">
                <h2 className="text-2xl font-black text-[#0A0A0A] mb-6">Perguntas Frequentes</h2>
                {article.faq && <FAQSection items={article.faq} locale="pt-BR" />}
              </section>

              {/* CTA final */}
              <EndArticleCTA
                headline="Tire Mais do Local Services Ads Antes e Depois da Migração"
                body="Revisamos verificação, tipos de serviço, área e atendimento dos leads, e acompanhamos cada lead do Local Services até a obra fechada para você saber quanto o canal vale de verdade."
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
