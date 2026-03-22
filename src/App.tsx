import './index.css'

const deliverables = [
  {
    icon: '\u{1F3A8}',
    title: 'Identidade Visual Nova',
    desc: 'Logo redesenhada, paleta de cores premium (verde + vinho + dourado), manual de marca e aplicações para papelaria e digital.',
    status: 'Pronto',
  },
  {
    icon: '\u{1F310}',
    title: 'Site Profissional Novo',
    desc: 'Landing page moderna com SEO, catálogo de soluções, formulário de contato e WhatsApp integrado. Mobile-first.',
    status: 'Pronto',
  },
  {
    icon: '\u{1F4F1}',
    title: 'Posts-Chave Instagram',
    desc: 'Grade de conteúdo estratégico: produto, lifestyle, bastidores e autoridade. Posts prontos para publicar.',
    status: 'Pronto',
  },
  {
    icon: '\u{1F680}',
    title: 'Lead-Spark (Prospecção Ativa)',
    desc: 'Ferramenta de prospecção via WhatsApp com scripts prontos para abordar hotéis, hospitais e pousadas.',
    status: 'Incluso',
  },
  {
    icon: '\u{1F4E3}',
    title: 'Google Ads',
    desc: 'Campanhas de busca para "fornecedor têxtil hotelaria", "enxoval hospitalar SP" e 50+ keywords qualificadas.',
    status: 'Pronto',
  },
  {
    icon: '\u{1F4CA}',
    title: 'Plano Estratégico 6 Meses',
    desc: 'Roadmap completo: fundação digital, prospecção ativa, Google Ads, expansão de carteira e upsell.',
    status: 'Pronto',
  },
  {
    icon: '\u{1F4CB}',
    title: 'Manual Lead-Spark',
    desc: 'Guia passo a passo para usar a ferramenta de prospecção: scripts, cadência, follow-up e objeções.',
    status: 'Incluso',
  },
  {
    icon: '\u{1F3AF}',
    title: 'Diagnóstico Completo',
    desc: '44 anos de mercado, posicionamento atual, oportunidades digitais e plano de ação personalizado.',
    status: 'Pronto',
  },
]

const roadmapItems = [
  {
    month: 'Mês 1',
    title: 'Fundação Digital',
    desc: 'Site novo no ar, identidade visual aplicada, Google Business Profile otimizado, Lead-Spark configurado',
    budget: 'R$600',
  },
  {
    month: 'Mês 2',
    title: 'Prospecção Ativa',
    desc: 'Lead-Spark rodando, primeiras abordagens a hotéis e hospitais, posts-chave publicados, Google Ads live',
    budget: 'R$1.000',
  },
  {
    month: 'Mês 3',
    title: 'Aceleração',
    desc: 'A/B test de anúncios, follow-up automatizado, primeiras reuniões com leads qualificados',
    budget: 'R$1.200',
  },
  {
    month: 'Mês 4',
    title: 'Expansão de Carteira',
    desc: 'Remarketing, campanha de autoridade (44 anos de mercado), novos segmentos: spas e restaurantes',
    budget: 'R$1.500',
  },
  {
    month: 'Mês 5',
    title: 'Upsell & Fidelização',
    desc: 'Cross-sell para clientes existentes, programa de indicação B2B, cases de sucesso no site',
    budget: 'R$1.500',
  },
  {
    month: 'Mês 6',
    title: 'Escala Nacional',
    desc: 'Campanhas para outros estados, parcerias com arquitetos/decoradores, Google Ads em 3+ regiões',
    budget: 'R$2.000',
  },
]

function App() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-40 bg-gray-950/80 backdrop-blur-xl border-b border-gray-800/50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-brand-500 flex items-center justify-center text-white font-bold text-sm">
              T
            </div>
            <span className="text-white font-semibold text-lg">Trion</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
            <a href="#entregaveis" className="hover:text-accent transition-colors">
              Entregas
            </a>
            <a href="#site" className="hover:text-accent transition-colors">
              Seu Site
            </a>
            <a href="#roadmap" className="hover:text-accent transition-colors">
              Roadmap
            </a>
            <a href="#investimento" className="hover:text-accent transition-colors">
              Investimento
            </a>
          </div>
          <a
            href="#investimento"
            className="bg-brand-500 hover:bg-brand-400 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Fechar Contrato
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-950/30 via-transparent to-transparent" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-3xl" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-brand-950/60 border border-brand-500/30 rounded-full px-4 py-1.5 mb-8 text-sm text-brand-300">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Proposta Comercial — Março 2026
            </div>
          </div>
          <h1 className="animate-fade-in-up delay-1 text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight mb-6">
            Fruto Da Vide
            <span className="block text-accent">no digital</span>
          </h1>
          <p className="animate-fade-in-up delay-2 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Identidade visual nova, site profissional, prospecção ativa e Google Ads
            para atrair hotéis, hospitais e pousadas. 44 anos de mercado merecem
            presença digital à altura.
          </p>
          <div className="animate-fade-in-up delay-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#entregaveis"
              className="glow-btn bg-brand-500 hover:bg-brand-400 text-white px-8 py-3.5 rounded-xl text-base font-semibold transition-all"
            >
              Ver o que preparamos
            </a>
            <a
              href="#investimento"
              className="border border-gray-700 hover:border-accent text-gray-300 hover:text-white px-8 py-3.5 rounded-xl text-base font-medium transition-all"
            >
              Ir para investimento
            </a>
          </div>
        </div>
      </section>

      {/* Pain Points / Market Opportunity */}
      <section className="py-20 border-t border-gray-800/50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              O mercado está esperando
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              44 anos de experiência. Zero presença digital. Vamos mudar isso.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              [
                'Sem site profissional',
                'Hotéis e hospitais pesquisam fornecedores no Google. Sem site, você não existe para eles.',
              ],
              [
                'Zero no Google',
                'Pesquisar "fornecedor têxtil hotelaria SP" não retorna a Fruto Da Vide. Oportunidade enorme.',
              ],
              [
                'Prospecção manual',
                'Depender de indicação e telefone limita o crescimento. Prospecção ativa via digital escala.',
              ],
              [
                'Identidade desatualizada',
                'A marca não reflete a qualidade premium dos produtos. Visual precisa acompanhar a excelência.',
              ],
              [
                'Instagram sem estratégia',
                '4.5k seguidores mas sem funil. Conteúdo precisa de direção para converter em leads B2B.',
              ],
              [
                'Concorrência avançando',
                'Concorrentes menores já investem em digital. Quem chega primeiro no Google ganha o cliente.',
              ],
            ].map(([title, desc], i) => (
              <div
                key={i}
                className="bg-gray-900/50 border border-gray-800/50 rounded-xl p-5 flex gap-4 items-start hover:border-brand-500/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-wine/10 flex items-center justify-center flex-shrink-0 text-wine font-bold text-sm">
                  {i + 1}
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">{title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <div className="inline-flex items-center gap-2 bg-brand-950/40 border border-brand-500/20 rounded-full px-5 py-2 text-brand-300">
              Todas as 6 oportunidades endereçadas na proposta abaixo
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section
        id="entregaveis"
        className="py-20 border-t border-gray-800/50 bg-gray-950/50"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              O que já está pronto
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              8 entregas completas. Tudo preparado antes de fechar o contrato.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {deliverables.map((d, i) => (
              <div
                key={i}
                className="bg-gray-900/60 border border-gray-800/50 rounded-xl p-6 hover:border-accent/40 transition-all group"
              >
                <div className="text-3xl mb-3">{d.icon}</div>
                <h3 className="text-white font-semibold mb-2 group-hover:text-accent-light transition-colors">
                  {d.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-3">
                  {d.desc}
                </p>
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-medium rounded-full px-3 py-1 ${
                    d.status === 'Pronto'
                      ? 'text-emerald-400 bg-emerald-400/10'
                      : 'text-amber-300 bg-amber-400/10'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      d.status === 'Pronto' ? 'bg-emerald-400' : 'bg-amber-400'
                    }`}
                  />
                  {d.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How Prospecting Works */}
      <section className="py-20 border-t border-gray-800/50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Como funciona a prospecção
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Google Ads atrai. Lead-Spark prospecta. Você fecha.
            </p>
          </div>
          <div className="space-y-6">
            {[
              {
                step: '1',
                title: 'Google encontra o cliente',
                desc: 'Hotel pesquisa "fornecedor de enxoval hoteleiro" no Google. Seu anúncio aparece primeiro. O lead chega no WhatsApp.',
              },
              {
                step: '2',
                title: 'Lead-Spark prospecta ativamente',
                desc: 'A ferramenta identifica hotéis e hospitais da região, envia mensagens personalizadas via WhatsApp com script profissional.',
              },
              {
                step: '3',
                title: 'Qualificação automática',
                desc: 'Scripts de qualificação filtram quem tem potencial: porte do estabelecimento, volume, urgência. Só leads quentes chegam a você.',
              },
              {
                step: '4',
                title: 'Você fecha a venda',
                desc: 'Com diagnóstico pronto e proposta personalizada, você apresenta as soluções da Fruto Da Vide. Nós cuidamos do follow-up.',
              },
            ].map((item, i) => (
              <div key={i} className="flex gap-5 items-start">
                <div className="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center flex-shrink-0 text-accent font-bold text-lg">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg mb-1">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 bg-gray-900/40 border border-gray-800/30 rounded-xl p-5">
            <p className="text-gray-300 text-sm">
              <span className="text-accent font-medium">Sobre o Lead-Spark:</span>{' '}
              É uma ferramenta exclusiva da Trion para prospecção B2B via WhatsApp.
              Você recebe o manual completo com scripts, cadência de mensagens e
              gestão de objeções. Funciona como um vendedor digital 24/7.
            </p>
          </div>
        </div>
      </section>

      {/* Site Preview */}
      <section
        id="site"
        className="py-20 border-t border-gray-800/50 bg-gray-950/50"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Seu site profissional
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Design premium, catálogo de soluções, SEO otimizado e WhatsApp
              integrado. Pronto para ir ao ar.
            </p>
          </div>

          {/* Browser Chrome */}
          <div className="bg-gray-900/60 border border-gray-800/50 rounded-2xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 bg-gray-900 border-b border-gray-800/50">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
              <div className="flex-1 bg-gray-800 rounded-md mx-4 px-3 py-1.5 text-xs text-gray-400 text-center">
                frondavide-vision.lovable.app
              </div>
            </div>
            <div className="relative w-full" style={{ paddingBottom: '62.5%' }}>
              <iframe
                src="https://frondavide-vision.lovable.app/"
                title="Fruto Da Vide — Site Preview"
                className="absolute inset-0 w-full h-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          {/* Site Features */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            {[
              {
                label: 'Catálogo B2B',
                desc: 'Soluções por segmento: hotéis, hospitais, spas',
              },
              {
                label: 'WhatsApp Direto',
                desc: 'Botão flutuante para contato imediato',
              },
              {
                label: 'SEO Otimizado',
                desc: 'Meta tags, schema markup, sitemap',
              },
              {
                label: 'Mobile-First',
                desc: 'Perfeito no celular e desktop',
              },
            ].map((f, i) => (
              <div
                key={i}
                className="bg-gray-900/40 border border-gray-800/30 rounded-xl p-4 text-center"
              >
                <p className="text-white font-medium text-sm mb-1">{f.label}</p>
                <p className="text-gray-500 text-xs">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section
        id="roadmap"
        className="py-20 border-t border-gray-800/50 bg-gray-950/50"
      >
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Roadmap de 6 meses
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              De zero digital a presença nacional. Cada mês com entregas concretas.
            </p>
          </div>
          <div className="relative">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-brand-500 via-accent to-gray-800" />
            <div className="space-y-8">
              {roadmapItems.map((item, i) => (
                <div
                  key={i}
                  className={`relative flex items-start gap-6 ${
                    i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-accent border-4 border-gray-950 z-10" />
                  <div
                    className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${
                      i % 2 === 0
                        ? 'md:pr-8 md:text-right'
                        : 'md:pl-8 md:ml-auto'
                    }`}
                  >
                    <div className="bg-gray-900/60 border border-gray-800/50 rounded-xl p-5 hover:border-accent/30 transition-colors">
                      <div
                        className="flex items-center gap-2 mb-2 justify-start md:justify-end"
                        style={
                          i % 2 !== 0
                            ? { justifyContent: 'flex-start' }
                            : undefined
                        }
                      >
                        <span className="text-accent font-bold text-sm">
                          {item.month}
                        </span>
                        <span className="text-gray-600">|</span>
                        <span className="text-gray-400 text-xs">
                          Mídia: {item.budget}
                        </span>
                      </div>
                      <h3 className="text-white font-semibold text-lg mb-1">
                        {item.title}
                      </h3>
                      <p className="text-gray-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* KPIs */}
      <section className="py-20 border-t border-gray-800/50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              O que muda na prática
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              De invisível no digital a referência no segmento têxtil para
              hotelaria.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                label: 'Presença no Google',
                from: 'Zero',
                to: 'Top 5',
                unit: 'busca local',
              },
              {
                label: 'Leads qualificados/mês',
                from: '0',
                to: '15-30',
                unit: '',
              },
              {
                label: 'Prospecção ativa',
                from: 'Manual',
                to: 'Automatizada',
                unit: '',
              },
              {
                label: 'Site profissional',
                from: 'Nenhum',
                to: 'Ativo',
                unit: 'com SEO',
              },
            ].map((kpi, i) => (
              <div
                key={i}
                className="bg-gray-900/60 border border-gray-800/50 rounded-xl p-6 text-center"
              >
                <p className="text-gray-400 text-sm mb-3">{kpi.label}</p>
                <div className="flex items-center justify-center gap-3">
                  <span className="text-gray-500 text-sm">{kpi.from}</span>
                  <span className="text-accent">&rarr;</span>
                  <span className="text-accent-light text-xl font-bold">
                    {kpi.to}
                  </span>
                </div>
                {kpi.unit && (
                  <p className="text-gray-500 text-xs mt-1">{kpi.unit}</p>
                )}
              </div>
            ))}
          </div>
          <div className="grid sm:grid-cols-3 gap-4 mt-4">
            {[
              {
                label: 'CPL Google Ads',
                from: '\u2014',
                to: '< R$25',
                unit: 'por lead B2B',
              },
              {
                label: 'Identidade visual',
                from: 'Desatualizada',
                to: 'Premium',
                unit: '',
              },
              {
                label: 'Constância',
                from: 'Indicação',
                to: 'Funil digital',
                unit: '',
              },
            ].map((kpi, i) => (
              <div
                key={i}
                className="bg-gray-900/60 border border-gray-800/50 rounded-xl p-6 text-center"
              >
                <p className="text-gray-400 text-sm mb-3">{kpi.label}</p>
                <div className="flex items-center justify-center gap-3">
                  <span className="text-gray-500 text-sm">{kpi.from}</span>
                  <span className="text-accent">&rarr;</span>
                  <span className="text-accent-light text-xl font-bold">
                    {kpi.to}
                  </span>
                </div>
                {kpi.unit && (
                  <p className="text-gray-500 text-xs mt-1">{kpi.unit}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scaling Vision */}
      <section className="py-16 border-t border-gray-800/50 bg-gray-950/50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-gradient-to-br from-brand-950 to-gray-900 border border-brand-500/20 rounded-2xl p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 text-center">
              Visão de futuro: escalar a Fruto Da Vide
            </h2>
            <p className="text-gray-400 text-center mb-8 max-w-2xl mx-auto">
              44 anos de excelência na fabricação. O digital vai multiplicar o
              alcance sem perder a qualidade que construiu a reputação.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-gray-800/30 border border-gray-700/30 rounded-xl p-6">
                <h3 className="text-white font-semibold mb-3">
                  Agora (Meses 1-3)
                </h3>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-0.5">&#10003;</span> Site
                    profissional + identidade visual nova
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-0.5">&#10003;</span>{' '}
                    Prospecção ativa via Lead-Spark
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-0.5">&#10003;</span> Google
                    Ads trazendo leads qualificados
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-0.5">&#10003;</span>{' '}
                    Instagram com conteúdo estratégico B2B
                  </li>
                </ul>
              </div>
              <div className="bg-accent/5 border border-accent/20 rounded-xl p-6">
                <h3 className="text-accent-light font-semibold mb-3">
                  Futuro (Meses 4-6+)
                </h3>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-0.5">&#10148;</span> Expansão
                    para outros estados
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-0.5">&#10148;</span> Parcerias
                    com arquitetos e decoradores
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-0.5">&#10148;</span> E-commerce
                    B2B para reposição de enxoval
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-0.5">&#10148;</span> Marca
                    referência nacional no segmento
                  </li>
                </ul>
              </div>
            </div>
            <p className="text-gray-500 text-sm text-center mt-6">
              A presença digital cria a demanda. A qualidade dos 44 anos converte
              em contratos.
            </p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 border-t border-gray-800/50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Quem vai cuidar do seu marketing
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Time dedicado ao crescimento digital da Fruto Da Vide.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6 mb-8">
            {[
              {
                role: 'Estrategista',
                desc: 'Coordenação geral, plano de ação, KPIs, reuniões mensais e visão de longo prazo',
                initials: 'GD',
              },
              {
                role: 'Analista de Tráfego',
                desc: 'Google Ads, otimização de campanhas, relatórios de performance e gestão de orçamento',
                initials: 'AT',
              },
              {
                role: 'Prospecção & Conteúdo',
                desc: 'Lead-Spark, scripts WhatsApp, produção de posts e gestão do Instagram',
                initials: 'PC',
              },
            ].map((member, i) => (
              <div
                key={i}
                className="bg-gray-900/60 border border-gray-800/50 rounded-xl overflow-hidden hover:border-accent/30 transition-all group"
              >
                <div className="aspect-[4/3] overflow-hidden bg-gradient-to-br from-brand-500/20 to-accent/10 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-brand-500/20 border-2 border-accent/30 flex items-center justify-center text-accent text-2xl font-bold">
                    {member.initials}
                  </div>
                </div>
                <div className="p-5 text-center">
                  <h3 className="text-white font-semibold text-lg mb-1">
                    {member.role}
                  </h3>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    {member.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section
        id="investimento"
        className="py-20 border-t border-gray-800/50 bg-gray-950/50"
      >
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Investimento
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Time de 3 pessoas dedicado. Sem surpresas. Resultados mensuráveis.
            </p>
          </div>

          {/* Two pricing cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Monthly */}
            <div className="bg-gray-900/60 border border-gray-800/50 rounded-2xl overflow-hidden">
              <div className="bg-gray-800/50 p-6 text-center">
                <p className="text-gray-400 text-sm font-medium mb-2">Mensal</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl md:text-5xl font-bold text-white">
                    R$1.500
                  </span>
                  <span className="text-gray-400 text-lg">/mês</span>
                </div>
                <p className="text-gray-500 text-sm mt-2">
                  Total: R$9.000 em 6 meses
                </p>
              </div>
              <div className="p-6">
                <p className="text-gray-400 text-sm mb-4">
                  Pagamento mensal recorrente. Sem compromisso de pagamento
                  antecipado.
                </p>
                <div className="space-y-2">
                  {[
                    'Pagamento mensal via PIX ou cartão',
                    'Sem desconto aplicado',
                    'Mesmo escopo de entrega',
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm">
                      <span className="text-gray-500 mt-0.5 flex-shrink-0">
                        &#10003;
                      </span>
                      <span className="text-gray-400">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Integral — anchor */}
            <div className="bg-gray-900/60 border-2 border-accent/50 rounded-2xl overflow-hidden relative">
              <div className="absolute top-4 right-4 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">
                ECONOMIZE R$2.100
              </div>
              <div className="bg-gradient-to-r from-brand-500 to-accent p-6 text-center">
                <p className="text-brand-100 text-sm font-medium mb-2">
                  Pagamento integral
                </p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl md:text-5xl font-bold text-white">
                    R$1.150
                  </span>
                  <span className="text-brand-200 text-lg">/mês</span>
                </div>
                <p className="text-brand-100 text-sm mt-2">
                  Total: R$6.900 (vs. R$9.000)
                </p>
              </div>
              <div className="p-6">
                <p className="text-gray-300 text-sm mb-4">
                  Pague o contrato inteiro e economize R$2.100. Mesmo time, mesmas
                  entregas.
                </p>
                <div className="space-y-2">
                  {[
                    'PIX à vista: R$6.900',
                    'Cartão parcelado: até 6x com juros do cartão',
                    '23% de desconto vs. mensal',
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm">
                      <span className="text-accent mt-0.5 flex-shrink-0">
                        &#10003;
                      </span>
                      <span className="text-gray-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* What's included */}
          <div className="bg-gray-900/60 border border-gray-800/50 rounded-2xl p-8 mb-8">
            <h3 className="text-white font-semibold text-lg mb-6">
              Incluído nas duas opções:
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                'Identidade visual completa (logo, paleta, manual)',
                'Site profissional com SEO otimizado',
                'Google Ads: setup + gestão mensal',
                'Lead-Spark: ferramenta de prospecção ativa',
                'Manual completo de prospecção via WhatsApp',
                'Posts-chave para Instagram (grade estratégica)',
                'Google Business Profile otimizado',
                'Relatórios mensais de performance',
                'Scripts de WhatsApp (abordagem, follow-up, objeções)',
                'Reunião mensal de alinhamento',
                'Diagnóstico completo do posicionamento',
                'Suporte contínuo via WhatsApp',
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2 text-sm">
                  <span className="text-accent mt-0.5 flex-shrink-0">
                    &#10003;
                  </span>
                  <span className="text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Media investment */}
          <div className="bg-gray-900/60 border border-gray-800/50 rounded-2xl p-8">
            <h3 className="text-white font-semibold text-lg mb-4">
              Investimento em mídia (pago separado):
            </h3>
            <div className="bg-gray-800/30 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-gray-400 text-sm">
                  Mês 1 (Google Ads + Lead-Spark)
                </span>
                <span className="text-white font-medium">R$600</span>
              </div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-gray-400 text-sm">
                  Mês 2-3 (Google Ads + prospecção ativa)
                </span>
                <span className="text-white font-medium">R$1.000-1.200</span>
              </div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-gray-400 text-sm">
                  Mês 4-6 (escala + novos segmentos)
                </span>
                <span className="text-white font-medium">R$1.500-2.000</span>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-gray-700/50">
                <span className="text-gray-300 font-medium">
                  Total 6 meses (mídia)
                </span>
                <span className="text-accent-light font-bold">R$7.800</span>
              </div>
            </div>

            <div className="mt-6 bg-brand-950/50 border border-brand-500/20 rounded-xl p-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-400 text-xs mb-1">
                    Pagamento integral + mídia
                  </p>
                  <p className="text-accent-light text-2xl font-bold">
                    R$14.700
                  </p>
                  <p className="text-gray-500 text-xs">
                    R$6.900 + R$7.800 mídia
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs mb-1">Mensal + mídia</p>
                  <p className="text-white text-2xl font-bold">R$16.800</p>
                  <p className="text-gray-500 text-xs">
                    R$9.000 + R$7.800 mídia
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-gray-800/50 bg-gray-950/50">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Pronta para levar a Fruto Da Vide ao digital?
          </h2>
          <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
            44 anos de excelência. Agora com presença digital à altura. Hotéis,
            hospitais e pousadas esperando para te encontrar.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/5561999999999?text=Oi%2C%20quero%20fechar%20o%20contrato%20de%20marketing%20da%20Fruto%20Da%20Vide!"
              target="_blank"
              rel="noopener noreferrer"
              className="glow-btn bg-brand-500 hover:bg-brand-400 text-white px-10 py-4 rounded-xl text-lg font-semibold transition-all inline-flex items-center gap-2"
            >
              Fechar contrato via WhatsApp
            </a>
          </div>
          <p className="text-gray-500 text-sm mt-6">
            Condições de pagamento flexíveis. Início imediato.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800/50 py-10">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-brand-500 flex items-center justify-center text-white font-bold text-sm">
              T
            </div>
            <span className="text-gray-400 text-sm">
              Trion Marketing &mdash; Assessoria de Crescimento
            </span>
          </div>
          <p className="text-gray-600 text-xs">
            Proposta confidencial &mdash; Fruto Da Vide &mdash; Março 2026
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
