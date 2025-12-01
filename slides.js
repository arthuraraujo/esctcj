// Definição de todos os slides da apresentação
const SLIDES_HTML = [
    // SLIDE 1: CAPA
    `<div class="slide active" data-slide="1">
        <div class="w-full h-full bg-gradient-to-br from-slate-900 to-slate-800 flex flex-col items-center justify-center text-center relative overflow-hidden">
            <div class="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-cyan-500/10 rounded-full blur-[120px]"></div>
            <div class="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]"></div>

            <div class="z-10 max-w-5xl px-8 flex flex-col items-center h-full justify-center">
                <h1 class="text-8xl font-black text-cyan-400 mb-4 tracking-tight" style="text-shadow: 0 0 25px rgba(34,211,238,0.4);">
                    ESCUDO TUCUJU
                </h1>
                <h2 class="text-4xl text-white font-medium mb-12 tracking-wide">
                    Cibersegurança que Pequenos Empresários Entendem
                </h2>
                
                <div class="max-w-3xl mx-auto mb-16">
                    <p class="text-2xl text-slate-300 leading-relaxed font-light">
                        Plataforma SaaS de monitoramento contínuo + tradução automática de riscos técnicos para linguagem de negócio
                    </p>
                </div>
                
                <div class="flex flex-col items-center gap-3 mt-8">
                    <div class="text-cyan-400 text-xl font-bold">
                        Foco inicial: PMEs do Amapá
                    </div>
                    <div class="text-slate-500 text-lg">
                        Programa Centelha 3 - Amapá 2025
                    </div>
                </div>
            </div>
        </div>
    </div>`,

    // SLIDE 2: O PROBLEMA
    `<div class="slide" data-slide="2">
        <div class="slide-container bg-white">
            <div class="mb-4 shrink-0">
                <h2 class="text-5xl font-extrabold tracking-tight text-slate-900">O Problema</h2>
                <p class="text-xl mt-2 font-medium text-red-500 font-semibold">PMEs brasileiras sob ataque: 192 milhões de tentativas em 12 meses</p>
            </div>
            
            <div class="flex flex-col h-full justify-between gap-4 pb-4">
                <!-- Section 1: National Reality -->
                <div class="bg-slate-50 rounded-r-lg p-5 border-l-[8px] border-red-600 shadow-sm flex flex-col justify-center">
                    <h3 class="text-slate-900 font-black text-sm uppercase mb-4 tracking-wide">
                        REALIDADE NACIONAL (KASPERSKY, 2024)
                    </h3>
                    <div class="flex justify-between items-center text-center px-12">
                        <div class="flex-1 border-r-2 border-slate-200">
                            <div class="text-6xl font-black text-red-600 leading-none">192M</div>
                            <div class="text-sm text-slate-600 mt-2 font-bold">Tentativas de ataques/ano</div>
                        </div>
                        <div class="flex-1 border-r-2 border-slate-200">
                            <div class="text-6xl font-black text-red-600 leading-none">73%</div>
                            <div class="text-sm text-slate-600 mt-2 font-bold">Já vítimas de ransomware</div>
                        </div>
                        <div class="flex-1">
                            <div class="text-6xl font-black text-red-600 leading-none">365</div>
                            <div class="text-sm text-slate-600 mt-2 font-bold">Ataques por minuto</div>
                        </div>
                    </div>
                </div>

                <!-- Section 2: Amapá Context -->
                <div class="bg-slate-50 rounded-r-lg p-5 border-l-[8px] border-emerald-500 shadow-sm flex flex-col justify-center">
                    <h3 class="text-slate-900 font-black text-sm uppercase mb-2 tracking-wide">NO AMAPÁ</h3>
                    <p class="text-slate-700 text-xl leading-normal">
                        Mais de <strong class="text-red-600">1.700 novas empresas</strong> abertas em 2023 (JUCAP), predominantemente em serviços, comércio e turismo. Aceleração da digitalização pós-pandemia <strong class="text-red-600">sem proteção adequada</strong>.
                    </p>
                </div>

                <!-- Section 3: Current Solutions -->
                <div class="bg-slate-50 rounded-r-lg p-5 border-l-[8px] border-blue-500 shadow-sm flex flex-col justify-center">
                    <h3 class="text-slate-900 font-black text-sm uppercase mb-3 tracking-wide">O QUE EXISTE HOJE</h3>
                    <div class="flex gap-6">
                        <div class="flex-1 bg-white p-3 rounded border border-slate-200">
                            <div class="text-lg text-slate-900 font-black mb-1">Empresas de TI locais</div>
                            <div class="text-base text-slate-600">R$ 2.500 por auditoria pontual + relatórios técnicos incompreensíveis</div>
                        </div>
                        <div class="flex-1 bg-white p-3 rounded border border-slate-200">
                            <div class="text-lg text-slate-900 font-black mb-1">Soluções corporativas</div>
                            <div class="text-base text-slate-600">R$ 5.000-15.000/mês, complexas, inacessíveis</div>
                        </div>
                    </div>
                </div>

                <!-- Section 4: Consequence -->
                <div class="bg-slate-800 rounded-r-lg p-5 border-l-[8px] border-red-600 shadow-sm flex flex-col justify-center">
                    <h3 class="font-black text-orange-400 uppercase text-sm mb-2 tracking-wide">CONSEQUÊNCIA</h3>
                    <p class="text-xl text-white">
                        Um único ataque pode custar <strong class="text-orange-400">R$ 6,75 milhões</strong> em média (IBM, 2024). Para PME, isso significa <strong class="text-orange-400">falência</strong>. 15% das PMEs atingidas por ransomware fecham as portas.
                    </p>
                </div>
            </div>
        </div>
    </div>`,

    // SLIDE 3: NOSSA SOLUÇÃO
    `<div class="slide" data-slide="3">
        <div class="slide-container bg-white">
            <div class="mb-4 shrink-0">
                <h2 class="text-5xl font-extrabold tracking-tight text-slate-900">Nossa Solução</h2>
                <p class="text-xl mt-2 font-medium text-slate-500">Monitoramento 24/7 + tradução para linguagem que empresário entende</p>
            </div>
            
            <div class="flex flex-col h-full justify-between gap-4 pb-4">
                
                <!-- Item 1 -->
                <div class="flex items-start p-5 rounded-xl bg-slate-50 border border-slate-200 shadow-sm">
                    <div class="bg-teal-600 text-white w-14 h-14 rounded-lg flex items-center justify-center text-3xl font-black mr-6 shrink-0 shadow-md">1</div>
                    <div>
                        <h3 class="text-xl font-black text-slate-800 mb-1 uppercase">Monitoramento Automático</h3>
                        <p class="text-slate-600 text-lg leading-snug">
                            Empresário cadastra ativos digitais (site, e-commerce, sistemas). Scanners rodam continuamente na nuvem identificando vulnerabilidades.
                        </p>
                    </div>
                </div>

                <!-- Item 2 - Highlight -->
                <div class="flex flex-col bg-emerald-50 p-6 rounded-xl shadow-md border border-emerald-200 relative flex-1">
                    <div class="absolute top-4 right-4 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded uppercase tracking-wider">Inovação</div>
                    <div class="flex items-start mb-4">
                        <div class="bg-teal-600 text-white w-14 h-14 rounded-lg flex items-center justify-center text-3xl font-black mr-6 shrink-0 shadow-md">2</div>
                        <div class="flex-1 pr-20">
                            <h3 class="text-xl font-black text-slate-800 uppercase mb-1">Motor de Tradução de Risco</h3>
                            <p class="text-slate-700 text-lg leading-snug">
                                Sistema proprietário transforma dados técnicos em alertas claros e acionáveis.
                            </p>
                        </div>
                    </div>
                    
                    <div class="bg-white p-4 rounded-lg border-l-4 border-emerald-500 shadow-sm mt-auto">
                        <div class="text-[10px] font-bold text-slate-400 uppercase mb-2 tracking-wider">Exemplo Real:</div>
                        <div class="text-red-400 text-sm line-through mb-2 font-mono">"SQL Injection endpoint /api/users (CVE-2024-1234, CVSS 8.9)"</div>
                        <div class="text-emerald-700 text-base font-bold">
                            <span class="font-black">Escudo Tucuju:</span> "URGENTE: Formulário do site pode vazar dados de clientes. Risco: multa LGPD. Ação: Contate seu desenvolvedor hoje"
                        </div>
                    </div>
                </div>

                <!-- Item 3 -->
                <div class="flex items-start p-5 rounded-xl bg-slate-50 border border-slate-200 shadow-sm">
                    <div class="bg-teal-600 text-white w-14 h-14 rounded-lg flex items-center justify-center text-3xl font-black mr-6 shrink-0 shadow-md">3</div>
                    <div>
                        <h3 class="text-xl font-black text-slate-800 mb-1 uppercase">Dashboard Visual</h3>
                        <p class="text-slate-600 text-lg leading-snug">
                            Semáforo (Verde/Amarelo/Vermelho), priorização clara, checklist específico de ações.
                        </p>
                    </div>
                </div>

                <!-- Footer Banner -->
                <div class="bg-teal-700 text-white text-center py-3 rounded-md font-bold text-lg shadow-md">
                    DIFERENCIAL: Não vendemos tecnologia. Vendemos clareza, proteção e tranquilidade.
                </div>

            </div>
        </div>
    </div>`,

    // SLIDE 4: INOVAÇÃO TECNOLÓGICA
    `<div class="slide" data-slide="4">
        <div class="slide-container bg-white">
            <div class="mb-4 shrink-0">
                <h2 class="text-5xl font-extrabold tracking-tight text-slate-900">Inovação Tecnológica</h2>
                <p class="text-xl mt-2 font-medium text-purple-800 font-semibold">Motor de Tradução de Risco: Nossa propriedade intelectual</p>
            </div>

            <div class="flex flex-col h-full gap-6">
                
                <!-- Grid for main cards -->
                <div class="grid grid-cols-2 gap-6 flex-1">
                    <!-- Card 1 -->
                    <div class="bg-purple-50 p-5 rounded-xl border-l-[6px] border-purple-800 shadow-sm flex flex-col">
                        <div class="w-8 h-8 bg-purple-800 text-white rounded-full flex items-center justify-center font-bold text-sm mb-3">1</div>
                        <h3 class="font-black text-slate-900 text-base uppercase mb-2">Classificador de Contexto</h3>
                        <p class="text-slate-700 text-sm leading-relaxed">
                            Analisa vulnerabilidade + tipo de negócio + dados sensíveis. Calcula impacto real de negócio, não apenas técnico.
                        </p>
                    </div>
                    
                    <!-- Card 2 -->
                    <div class="bg-purple-50 p-5 rounded-xl border-l-[6px] border-purple-800 shadow-sm flex flex-col">
                        <div class="w-8 h-8 bg-purple-800 text-white rounded-full flex items-center justify-center font-bold text-sm mb-3">2</div>
                        <h3 class="font-black text-slate-900 text-base uppercase mb-2">Tradutor Linguístico</h3>
                        <p class="text-slate-700 text-sm leading-relaxed">
                            Converte jargão técnico em português claro usando NLP e templates adaptativos por setor (hotel vs e-commerce vs restaurante).
                        </p>
                    </div>

                    <!-- Card 3 -->
                    <div class="bg-purple-50 p-5 rounded-xl border-l-[6px] border-purple-800 shadow-sm flex flex-col">
                        <div class="w-8 h-8 bg-purple-800 text-white rounded-full flex items-center justify-center font-bold text-sm mb-3">3</div>
                        <h3 class="font-black text-slate-900 text-base uppercase mb-2">Gerador de Ações</h3>
                        <p class="text-slate-700 text-sm leading-relaxed">
                            Cria recomendações específicas e factíveis baseado nos recursos do cliente.
                        </p>
                    </div>

                    <!-- MOAT Card -->
                    <div class="bg-orange-50 p-5 rounded-xl border-l-[6px] border-orange-400 shadow-sm flex flex-col justify-center">
                        <h3 class="font-black text-orange-500 text-base uppercase mb-2">MOAT REAL</h3>
                        <p class="text-slate-800 text-base font-medium leading-relaxed">
                            Não é apenas tech (commoditizável). É tech + contexto regional + UX para não-técnicos.
                        </p>
                    </div>
                </div>

                <!-- Bottom Section: Technology Bar & Details -->
                <div class="mt-auto">
                    <div class="bg-purple-100 p-3 rounded-t-lg border-l-[6px] border-purple-300">
                        <h4 class="text-purple-800 font-bold uppercase text-[10px] mb-1 tracking-widest">TECNOLOGIA</h4>
                        <p class="text-slate-700 text-xs font-medium">
                            Cloud-native (AWS/GCP) escalável • Orquestração de scanners de segurança • Algoritmos proprietários de classificação e tradução • Interface web responsiva
                        </p>
                    </div>
                    <div class="grid grid-cols-3 gap-6 mt-4">
                        <div class="bg-purple-50 p-4 rounded-lg border border-purple-100 text-center shadow-sm">
                            <div class="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">Estágio</div>
                            <div class="font-bold text-purple-900 text-base">Protótipo funcional</div>
                        </div>
                        <div class="bg-purple-50 p-4 rounded-lg border border-purple-100 text-center shadow-sm">
                            <div class="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">Proteção IP</div>
                            <div class="font-bold text-purple-900 text-base">Patente em preparação (INPI)</div>
                        </div>
                        <div class="bg-purple-50 p-4 rounded-lg border border-purple-100 text-center shadow-sm">
                            <div class="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">Arquitetura</div>
                            <div class="font-bold text-purple-900 text-base">Validada tecnicamente</div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </div>`,

    // SLIDE 5: MERCADO
    `<div class="slide" data-slide="5">
        <div class="slide-container bg-white">
            <div class="mb-4 shrink-0">
                <h2 class="text-5xl font-extrabold tracking-tight text-slate-900">Mercado Endereçável</h2>
                <p class="text-xl mt-2 font-medium text-blue-500">Oportunidade regional com potencial nacional</p>
            </div>
            
            <div class="flex flex-col h-full gap-8">
                
                <!-- Top Row: Two Main Columns -->
                <div class="flex gap-8 h-2/3">
                    <!-- Left: Amapá Stats -->
                    <div class="flex-1 bg-white rounded-xl p-0 border-[3px] border-blue-100 flex flex-col overflow-hidden shadow-sm">
                        <div class="bg-white p-6 border-b border-blue-100">
                            <h3 class="text-blue-600 font-black text-2xl uppercase mb-1">AMAPÁ (ANO 1)</h3>
                            <p class="text-slate-500 text-sm">Foco inicial - Dados JUCAP</p>
                        </div>
                        
                        <div class="p-6 flex-1 flex flex-col justify-between">
                            <div class="grid grid-cols-2 gap-6">
                                <div>
                                    <div class="text-5xl font-black text-blue-600 mb-1">1.772</div>
                                    <div class="text-sm text-slate-600 font-medium">novas empresas em 2023</div>
                                </div>
                                <div>
                                    <div class="text-5xl font-black text-blue-600 mb-1">617</div>
                                    <div class="text-sm text-slate-600 font-medium">empresas Jan-Abr/2023</div>
                                </div>
                            </div>

                            <div class="grid grid-cols-2 gap-6">
                                <div class="space-y-2 text-lg font-bold text-slate-600">
                                    <div class="block">50% Serviços</div>
                                    <div class="block">35% Comércio</div>
                                </div>
                                <div>
                                    <div class="text-3xl font-black text-blue-600 mb-1">27,9%</div>
                                    <div class="text-sm text-slate-600 font-medium">taxa sobrevivência 5 anos</div>
                                </div>
                            </div>

                            <div class="bg-blue-700 text-white py-4 px-6 rounded-lg text-center shadow-md mt-2">
                                <div class="text-xs font-bold uppercase opacity-90 mb-1">Meta Ano 1 conservadora</div>
                                <div class="text-4xl font-black">45 clientes</div>
                            </div>
                        </div>
                    </div>

                    <!-- Right: Potential -->
                    <div class="flex-1 bg-blue-50 rounded-xl p-0 border-[3px] border-blue-200 flex flex-col overflow-hidden shadow-sm">
                        <div class="p-6 border-b border-blue-200/50">
                            <h3 class="text-blue-800 font-black text-2xl uppercase mb-1">POTENCIAL AMAPÁ</h3>
                            <p class="text-slate-500 text-sm">Mercado endereçável</p>
                        </div>

                        <div class="p-6 flex-1 flex flex-col justify-center gap-6">
                            <div class="bg-white p-5 rounded-lg border border-blue-100 shadow-sm">
                                <p class="text-slate-700 text-lg leading-snug">
                                    Empresas ativas com presença digital estimadas em <strong class="text-blue-700 text-xl">800-1.200</strong> (sites, sistemas, e-commerce)
                                </p>
                            </div>
                            
                            <div class="bg-white p-5 rounded-lg border border-blue-100 shadow-sm">
                                <p class="text-slate-700 text-lg leading-snug">
                                    Potencial médio-prazo no estado: <strong class="text-blue-700 text-xl">150-200 clientes</strong>
                                </p>
                            </div>

                            <div class="bg-white p-5 rounded-lg border border-blue-100 shadow-sm">
                                <p class="text-slate-700 text-lg leading-snug">
                                    Digitalização acelerada pós-pandemia com <strong class="text-blue-700 text-xl">baixa proteção</strong>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Bottom Row: Brazil -->
                <div class="h-1/3 bg-white border border-slate-200 rounded-xl p-0 shadow-sm flex flex-col overflow-hidden">
                    <div class="bg-slate-50 px-6 py-3 border-b border-slate-200">
                        <h3 class="text-slate-700 font-black uppercase text-xl">BRASIL (EXPANSÃO)</h3>
                    </div>
                    <div class="flex-1 flex items-center justify-around p-4">
                        <div class="text-center px-8">
                            <div class="text-5xl font-black text-slate-800 mb-1">21,7M</div>
                            <div class="text-base text-slate-500 font-medium">Empresas ativas</div>
                        </div>
                        <div class="w-px h-16 bg-slate-200"></div>
                        <div class="text-center px-8">
                            <div class="text-5xl font-black text-slate-800 mb-1">99%</div>
                            <div class="text-base text-slate-500 font-medium">São PMEs</div>
                        </div>
                        <div class="w-px h-16 bg-slate-200"></div>
                        <div class="text-center px-8">
                            <div class="text-5xl font-black text-slate-800 mb-1">R$ 2,3 bi</div>
                            <div class="text-base text-slate-500 font-medium">Mercado cibersegurança PMEs/ano</div>
                        </div>
                        <div class="w-px h-16 bg-slate-200"></div>
                        <div class="text-center px-8">
                            <div class="text-5xl font-black text-slate-800 mb-1">&lt; 5%</div>
                            <div class="text-base text-slate-500 font-medium">Penetração atual</div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </div>`,

    // SLIDE 6: MODELO DE NEGÓCIO
    `<div class="slide" data-slide="6">
        <div class="slide-container bg-white">
            <div class="mb-4 shrink-0">
                <h2 class="text-5xl font-extrabold tracking-tight text-slate-900">Modelo de Negócio</h2>
                <p class="text-xl mt-2 font-medium text-green-600">SaaS B2B com pricing acessível para PME</p>
            </div>

            <div class="flex flex-col h-full">
                <!-- Cards Row -->
                <div class="flex gap-8 h-[65%] mb-8 items-start pt-4">
                    <!-- Essential -->
                    <div class="flex-1 bg-white border border-green-200 rounded-xl p-6 text-left shadow-sm flex flex-col h-full relative">
                        <h3 class="text-green-700 font-bold text-xl mb-2">Essencial</h3>
                        <div class="mb-6 border-b border-slate-100 pb-4 relative">
                            <span class="text-5xl font-black text-slate-800 tracking-tighter">R$ 197</span><span class="text-slate-400 text-sm font-medium">/mês</span>
                        </div>
                        <ul class="space-y-4 text-base text-slate-700 mb-6 flex-1 font-medium">
                            <li class="flex items-center border-b border-dashed border-slate-100 pb-2"><div class="w-1.5 h-1.5 bg-slate-400 rounded-full mr-2"></div> 1 ativo monitorado</li>
                            <li class="flex items-center border-b border-dashed border-slate-100 pb-2"><div class="w-1.5 h-1.5 bg-slate-400 rounded-full mr-2"></div> Alertas traduzidos</li>
                            <li class="flex items-center border-b border-dashed border-slate-100 pb-2"><div class="w-1.5 h-1.5 bg-slate-400 rounded-full mr-2"></div> Dashboard web</li>
                        </ul>
                        <div class="text-sm text-slate-400 italic border-t border-slate-100 pt-4">Pequenos comércios, restaurantes</div>
                    </div>

                    <!-- Protection -->
                    <div class="flex-1 bg-white border-[3px] border-green-600 rounded-xl p-6 text-left shadow-lg flex flex-col h-[105%] transform -translate-y-4 relative z-10">
                        <h3 class="text-green-700 font-bold text-xl mb-2">Proteção</h3>
                        <div class="mb-6 border-b border-slate-100 pb-4">
                            <span class="text-6xl font-black text-slate-900 tracking-tighter">R$ 347</span><span class="text-slate-400 text-sm font-medium">/mês</span>
                        </div>
                        <ul class="space-y-4 text-base text-slate-900 font-bold mb-6 flex-1">
                            <li class="flex items-center border-b border-dashed border-slate-100 pb-2"><div class="w-1.5 h-1.5 bg-green-600 rounded-full mr-2"></div> 3 ativos monitorados</li>
                            <li class="flex items-center border-b border-dashed border-slate-100 pb-2"><div class="w-1.5 h-1.5 bg-green-600 rounded-full mr-2"></div> Suporte WhatsApp</li>
                            <li class="flex items-center border-b border-dashed border-slate-100 pb-2"><div class="w-1.5 h-1.5 bg-green-600 rounded-full mr-2"></div> Relatórios mensais</li>
                        </ul>
                        <div class="text-sm text-green-700 font-bold border-t border-slate-100 pt-4 uppercase">Hotéis, pousadas (MAIS ESCOLHIDO)</div>
                    </div>

                    <!-- Advanced -->
                    <div class="flex-1 bg-white border border-green-200 rounded-xl p-6 text-left shadow-sm flex flex-col h-full relative">
                        <h3 class="text-green-700 font-bold text-xl mb-2">Avançado</h3>
                        <div class="mb-6 border-b border-slate-100 pb-4">
                            <span class="text-5xl font-black text-slate-800 tracking-tighter">R$ 597</span><span class="text-slate-400 text-sm font-medium">/mês</span>
                        </div>
                        <ul class="space-y-4 text-base text-slate-700 mb-6 flex-1 font-medium">
                            <li class="flex items-center border-b border-dashed border-slate-100 pb-2"><div class="w-1.5 h-1.5 bg-slate-400 rounded-full mr-2"></div> Monitoramento ilimitado</li>
                            <li class="flex items-center border-b border-dashed border-slate-100 pb-2"><div class="w-1.5 h-1.5 bg-slate-400 rounded-full mr-2"></div> Consultoria mensal 2h</li>
                            <li class="flex items-center border-b border-dashed border-slate-100 pb-2"><div class="w-1.5 h-1.5 bg-slate-400 rounded-full mr-2"></div> SLA de resposta</li>
                        </ul>
                        <div class="text-sm text-slate-400 italic border-t border-slate-100 pt-4">E-commerces, cooperativas</div>
                    </div>
                </div>

                <!-- Bottom Strategy Boxes -->
                <div class="flex gap-8 h-[35%] mt-auto">
                    <div class="flex-1 bg-green-50 border-l-[6px] border-green-500 rounded-r-xl p-6 shadow-sm">
                        <h4 class="text-green-800 font-bold uppercase text-sm mb-3 tracking-wider">ESTRATÉGIA DE PRICING</h4>
                        <ul class="space-y-2 text-base text-slate-700 font-medium leading-relaxed">
                            <li>15% abaixo de soluções corporativas</li>
                            <li>40% acima do custo de "fazer nada"</li>
                            <li>Margem bruta: <strong class="text-green-800">70-84%</strong> (SaaS típico)</li>
                        </ul>
                    </div>
                    <div class="flex-1 bg-green-50 border-l-[6px] border-green-500 rounded-r-xl p-6 shadow-sm">
                        <h4 class="text-green-800 font-bold uppercase text-sm mb-3 tracking-wider">GO-TO-MARKET</h4>
                        <ul class="space-y-2 text-base text-slate-700 font-medium leading-relaxed">
                            <li><strong class="text-green-800">Parcerias B2B2C:</strong> SEBRAE-AP e FECOMÉRCIO-AP (acesso a 800+ PMEs)</li>
                            <li><strong class="text-green-800">Workshops educativos</strong> gratuitos como canal de conversão</li>
                            <li>Casos de sucesso + indicação</li>
                        </ul>
                    </div>
                </div>

            </div>
        </div>
    </div>`,

    // SLIDE 7: PROJEÇÃO FINANCEIRA
    `<div class="slide" data-slide="7">
        <div class="slide-container bg-white">
            <div class="mb-4 shrink-0">
                <h2 class="text-5xl font-extrabold tracking-tight text-slate-900">Projeção Financeira</h2>
                <p class="text-xl mt-2 font-medium text-red-600">Números conservadores baseados em dados de mercado</p>
            </div>
            
            <div class="flex flex-col h-full justify-between pb-2">
                
                <!-- Columns Container -->
                <div class="flex gap-6 h-[60%] mb-4">
                    
                    <!-- Ano 1 -->
                    <div class="flex-1 flex flex-col rounded-xl shadow-sm border border-slate-200 overflow-hidden bg-slate-50">
                        <div class="p-4 border-t-[6px] border-red-500">
                            <h3 class="text-red-600 font-black text-2xl uppercase">ANO 1</h3>
                        </div>
                        <div class="flex-1 px-6 pb-4 space-y-3 relative flex flex-col justify-center">
                            <div class="flex justify-between text-sm border-b border-slate-200 pb-2">
                                <span class="text-slate-600 font-medium">Clientes:</span>
                                <strong class="text-slate-900">45</strong>
                            </div>
                            <div class="flex justify-between text-sm border-b border-slate-200 pb-2">
                                <span class="text-slate-600 font-medium">Ticket médio:</span>
                                <strong class="text-slate-900">R$ 347/mês</strong>
                            </div>
                            <div class="flex justify-between text-sm border-b border-slate-200 pb-2">
                                <span class="text-slate-600 font-medium">MRR final:</span>
                                <strong class="text-slate-900">R$ 15.615</strong>
                            </div>
                            
                            <div class="bg-white p-3 -mx-3 rounded my-1 shadow-sm border border-slate-200">
                                <div class="flex justify-between items-center">
                                    <span class="text-slate-600 font-bold text-sm">ARR:</span>
                                    <strong class="text-red-600 text-xl font-black">R$ 187.380</strong>
                                </div>
                            </div>

                            <div class="flex justify-between text-sm border-b border-slate-200 pb-2">
                                <span class="text-slate-600 font-medium">Custos:</span>
                                <strong class="text-slate-900">R$ 95.000</strong>
                            </div>
                            <div class="flex justify-between text-sm border-b border-slate-200 pb-2">
                                <span class="text-slate-600 font-medium">Margem:</span>
                                <strong class="text-slate-900">49%</strong>
                            </div>
                            <div class="flex justify-between text-sm">
                                <span class="text-slate-600 font-medium">Break-even:</span>
                                <strong class="text-slate-900">Mês 11</strong>
                            </div>
                        </div>
                    </div>

                    <!-- Ano 2 -->
                    <div class="flex-1 flex flex-col rounded-xl shadow-sm border border-slate-200 overflow-hidden bg-slate-50">
                        <div class="p-4 border-t-[6px] border-red-500">
                            <h3 class="text-red-600 font-black text-2xl uppercase">ANO 2</h3>
                        </div>
                        <div class="flex-1 px-6 pb-4 space-y-4 relative flex flex-col justify-center">
                            <div class="flex justify-between text-sm border-b border-slate-200 pb-2">
                                <span class="text-slate-500 font-medium">Clientes:</span>
                                <strong class="text-slate-900">180</strong>
                            </div>
                            <div class="flex justify-between text-sm border-b border-slate-200 pb-2">
                                <span class="text-slate-500 font-medium">Expansão:</span>
                                <strong class="text-slate-900">Amapá + Pará</strong>
                            </div>
                            
                            <div class="bg-white p-3 -mx-3 rounded border border-slate-200 shadow-sm">
                                <div class="flex justify-between items-center">
                                    <span class="text-slate-500 font-medium text-sm">ARR:</span>
                                    <strong class="text-red-600 text-xl font-black">R$ 749.520</strong>
                                </div>
                            </div>

                            <div class="flex justify-between text-sm mt-auto">
                                <span class="text-slate-500 font-medium">Margem:</span>
                                <strong class="text-slate-900">62%</strong>
                            </div>
                        </div>
                    </div>

                    <!-- Ano 3 -->
                    <div class="flex-1 flex flex-col rounded-xl shadow-sm border border-slate-200 overflow-hidden bg-slate-50">
                        <div class="p-4 border-t-[6px] border-red-500">
                            <h3 class="text-red-600 font-black text-2xl uppercase">ANO 3</h3>
                        </div>
                        <div class="flex-1 px-6 pb-4 space-y-4 relative flex flex-col justify-center">
                            <div class="flex justify-between text-sm border-b border-slate-200 pb-2">
                                <span class="text-slate-500 font-medium">Clientes:</span>
                                <strong class="text-slate-900">450</strong>
                            </div>
                            <div class="flex justify-between text-sm border-b border-slate-200 pb-2">
                                <span class="text-slate-500 font-medium">Cobertura:</span>
                                <strong class="text-slate-900">Região Norte</strong>
                            </div>
                            
                            <div class="bg-white p-3 -mx-3 rounded border border-slate-200 shadow-sm">
                                <div class="flex justify-between items-center">
                                    <span class="text-slate-500 font-medium text-sm">ARR:</span>
                                    <strong class="text-red-600 text-xl font-black">R$ 1.873.800</strong>
                                </div>
                            </div>

                            <div class="flex justify-between text-sm mt-auto">
                                <span class="text-slate-500 font-medium">Margem:</span>
                                <strong class="text-slate-900">68%</strong>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Bottom Assumptions Box -->
                <div class="bg-orange-50 rounded-xl p-5 border-l-[8px] border-orange-200 shadow-sm mb-4">
                    <h4 class="text-orange-500 font-bold text-xs uppercase mb-3 tracking-wide">PREMISSAS CONSERVADORAS</h4>
                    <div class="grid grid-cols-3 gap-6">
                        <div class="space-y-1">
                            <div class="flex justify-between text-sm text-slate-800 font-medium">
                                <span>Churn: 36%/ano</span>
                            </div>
                            <div class="text-[10px] text-slate-500">(realista para PME)</div>
                            <div class="flex justify-between text-sm text-slate-800 font-bold mt-1">
                                <span>LTV/CAC: 14,9x</span>
                            </div>
                        </div>
                        <div class="space-y-1">
                            <div class="flex justify-between text-sm text-slate-800 font-medium">
                                <span>CAC: R$ 650</span>
                            </div>
                            <div class="text-[10px] text-slate-500">(via parcerias)</div>
                            <div class="flex justify-between text-sm text-slate-800 font-bold mt-1">
                                <span>Payback: 3 meses</span>
                            </div>
                        </div>
                        <div class="space-y-1">
                            <div class="flex justify-between text-sm text-slate-800 font-medium">
                                <span>LTV: R$ 9.716</span>
                            </div>
                            <div class="text-[10px] text-slate-500">(28 meses retenção)</div>
                            <div class="flex justify-between text-sm text-slate-800 font-bold mt-1">
                                <span>Nenhum cliente enterprise (upside)</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="bg-green-100 text-green-800 text-[10px] font-bold text-center py-3 rounded uppercase tracking-wide">
                    VALIDAÇÃO: Unit economics baseados em benchmark SaaS B2B regional + dados piloto
                </div>

            </div>
        </div>
    </div>`,

    // SLIDE 8: CONCORRÊNCIA
    `<div class="slide" data-slide="8">
        <div class="slide-container bg-white">
            <div class="mb-4 shrink-0">
                <h2 class="text-5xl font-extrabold tracking-tight text-slate-900">Concorrência</h2>
                <p class="text-xl mt-2 font-medium text-orange-400">Posicionamento único no mercado</p>
            </div>
            
            <!-- Top Cards -->
            <div class="grid grid-cols-3 gap-6 mb-8 flex-1">
                <div class="bg-white border border-slate-200 p-6 rounded-xl shadow-sm flex flex-col border-t-[6px] border-t-orange-500">
                    <h3 class="font-bold text-slate-800 text-xl mb-1">Internacionais</h3>
                    <p class="text-xs text-slate-500 mb-4">Sucuri, Cloudflare, SiteLock</p>
                    
                    <div class="text-xs font-bold text-green-600 mb-1 uppercase">Pontos fortes:</div>
                    <div class="text-sm text-slate-700 mb-3 leading-tight">Marca estabelecida, preço competitivo</div>
                    
                    <div class="text-xs font-bold text-red-600 mb-1 uppercase">Pontos fracos:</div>
                    <div class="text-sm text-slate-700 leading-tight">Interface inglês, alertas técnicos, zero suporte local</div>
                </div>

                <div class="bg-white border border-slate-200 p-6 rounded-xl shadow-sm flex flex-col border-t-[6px] border-t-orange-500">
                    <h3 class="font-bold text-slate-800 text-xl mb-1">TI Local</h3>
                    <p class="text-xs text-slate-500 mb-4">12 empresas em Macapá</p>
                    
                    <div class="text-xs font-bold text-green-600 mb-1 uppercase">Pontos fortes:</div>
                    <div class="text-sm text-slate-700 mb-3 leading-tight">Conhecem mercado, presença física</div>
                    
                    <div class="text-xs font-bold text-red-600 mb-1 uppercase">Pontos fracos:</div>
                    <div class="text-sm text-slate-700 leading-tight">Serviço pontual, não preventivo, não escalável, relatórios incompreensíveis</div>
                </div>

                <div class="bg-white border border-slate-200 p-6 rounded-xl shadow-sm border-t-[6px] border-t-red-500 flex flex-col">
                    <h3 class="font-bold text-slate-800 text-xl mb-1">"Fazer Nada"</h3>
                    <p class="text-xs text-slate-500 mb-4">Maior concorrente (90% PMEs)</p>
                    
                    <div class="text-xs font-bold text-green-600 mb-1 uppercase">Ponto forte:</div>
                    <div class="text-sm text-slate-700 mb-3 leading-tight">Custo zero</div>
                    
                    <div class="text-xs font-bold text-red-600 mb-1 uppercase">Ponto fraco:</div>
                    <div class="text-sm text-slate-700 leading-tight">Risco desconhecido até ser tarde demais</div>
                </div>
            </div>

            <!-- Comparison Table -->
            <div class="w-full bg-orange-50 rounded-xl border border-orange-200 overflow-hidden mb-auto">
                <div class="grid grid-cols-4 bg-[#F37021] text-white font-bold text-sm uppercase">
                    <div class="p-4">Critério</div>
                    <div class="p-4 text-center">Internacionais</div>
                    <div class="p-4 text-center">TI Local</div>
                    <div class="p-4 text-center bg-[#E65100]">ESCUDO TUCUJU</div>
                </div>
                <div class="grid grid-cols-4 bg-orange-50 text-sm items-center border-b border-orange-200">
                    <div class="p-4 font-bold text-slate-800">Contínuo</div>
                    <div class="p-4 text-center font-bold text-green-600">SIM</div>
                    <div class="p-4 text-center font-bold text-red-600">NÃO</div>
                    <div class="p-4 text-center font-bold text-green-600 bg-orange-100">SIM</div>
                </div>
                <div class="grid grid-cols-4 bg-orange-50 text-sm items-center">
                    <div class="p-4 font-bold text-slate-800">Português claro</div>
                    <div class="p-4 text-center font-bold text-red-600">NÃO</div>
                    <div class="p-4 text-center font-bold text-slate-600">Parcial</div>
                    <div class="p-4 text-center font-bold text-green-600 bg-orange-100">SIM</div>
                </div>
            </div>

            <!-- Footer Banner -->
            <div class="bg-[#F37021] text-white text-center py-4 rounded-lg font-bold shadow-md text-xl mt-6">
                MOAT: Tech + contexto regional + UX não-técnicos + parcerias institucionais
            </div>
        </div>
    </div>`,

    // SLIDE 9: IMPACTO
    `<div class="slide" data-slide="9">
        <div class="w-full h-full bg-[#1B5E20] px-16 py-10 flex flex-col relative box-border">
            <!-- Header -->
            <div class="mb-8">
                <h1 class="text-6xl font-black text-white mb-3 tracking-tight">Impacto Socioambiental - ODS 9</h1>
                <p class="text-2xl text-white/80 font-light">Infraestrutura digital resiliente para economia local</p>
            </div>

            <!-- Contribution Box -->
            <div class="bg-white/10 border border-white/20 rounded-xl p-5 mb-6 backdrop-blur-sm">
                <h3 class="text-white font-bold uppercase text-sm mb-2 opacity-90 tracking-wider">CONTRIBUIÇÃO PARA ODS 9</h3>
                <p class="text-white italic text-lg font-light">"Construir infraestruturas resilientes, promover industrialização inclusiva e fomentar inovação"</p>
            </div>

            <!-- 3 Stats Boxes -->
            <div class="grid grid-cols-3 gap-6 mb-6">
                <div class="bg-white/10 rounded-xl p-6 text-center border border-white/10 shadow-lg">
                    <div class="text-6xl font-black text-white mb-2">45</div>
                    <div class="text-[10px] text-white uppercase font-bold tracking-widest">PMEs digitalmente protegidas</div>
                </div>
                <div class="bg-white/10 rounded-xl p-6 text-center border border-white/10 shadow-lg">
                    <div class="text-6xl font-black text-white mb-2">380+</div>
                    <div class="text-[10px] text-white uppercase font-bold tracking-widest">Empregos Indiretos preservados</div>
                </div>
                <div class="bg-white/10 rounded-xl p-6 text-center border border-white/10 shadow-lg">
                    <div class="text-6xl font-black text-white mb-2">12.000+</div>
                    <div class="text-[10px] text-white uppercase font-bold tracking-widest">Dados de consumidores protegidos</div>
                </div>
            </div>

            <!-- Direct vs Indirect Columns -->
            <div class="grid grid-cols-2 gap-12 mb-auto border-t border-white/20 pt-6">
                <div>
                    <h3 class="text-white font-bold text-lg mb-4 uppercase">Impacto Direto</h3>
                    <ul class="space-y-3">
                        <li class="flex items-center text-white text-base">
                            <span class="bg-white text-[#1B5E20] w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs mr-3 shrink-0">1</span>
                            45 PMEs protegidas em 12 meses
                        </li>
                        <li class="flex items-center text-white text-base">
                            <span class="bg-white text-[#1B5E20] w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs mr-3 shrink-0">2</span>
                            Média 8,5 funcionários/PME preservados
                        </li>
                        <li class="flex items-center text-white text-base">
                            <span class="bg-white text-[#1B5E20] w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs mr-3 shrink-0">3</span>
                            Milhares de dados sensíveis protegidos
                        </li>
                    </ul>
                </div>
                <div>
                    <h3 class="text-white font-bold text-lg mb-4 uppercase">Impacto Indireto</h3>
                    <ul class="space-y-3">
                        <li class="flex items-center text-white text-base">
                            <span class="bg-white text-[#1B5E20] w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs mr-3 shrink-0">1</span>
                            Redução de barreira para digitalização segura
                        </li>
                        <li class="flex items-center text-white text-base">
                            <span class="bg-white text-[#1B5E20] w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs mr-3 shrink-0">2</span>
                            Ambiente de negócios mais confiável
                        </li>
                        <li class="flex items-center text-white text-base">
                            <span class="bg-white text-[#1B5E20] w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs mr-3 shrink-0">3</span>
                            Capacitação de empresários (workshops gratuitos)
                        </li>
                        <li class="flex items-center text-white text-base">
                            <span class="bg-white text-[#1B5E20] w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs mr-3 shrink-0">4</span>
                            Conformidade LGPD facilitada
                        </li>
                    </ul>
                </div>
            </div>
            
            <div class="absolute bottom-0 left-0 w-full bg-black/30 py-6 text-center text-white font-bold border-t border-white/10">
                VISÃO: Fazer do Amapá referência em digitalização segura e inclusiva na Amazônia
            </div>
        </div>
    </div>`,

    // SLIDE 10: EQUIPE
    `<div class="slide" data-slide="10">
        <div class="slide-container bg-white">
            <div class="mb-4 shrink-0">
                <h2 class="text-5xl font-extrabold tracking-tight text-slate-900">A Equipe</h2>
                <p class="text-xl mt-2 font-medium text-sky-600">Expertise técnica + conhecimento do mercado local</p>
            </div>
            
            <!-- 3 Columns Layout -->
            <div class="grid grid-cols-3 gap-8 h-[60%] mb-8">
                
                <!-- Col 1 -->
                <div class="bg-sky-50 rounded-xl p-8 border-t-[6px] border-sky-400 shadow-sm flex flex-col h-full">
                    <h3 class="text-sky-600 font-bold uppercase text-sm tracking-widest mb-2">COORDENADOR</h3>
                    <div class="text-3xl font-black text-slate-800 mb-6">CTO</div>
                    
                    <div class="mb-6 flex-1">
                        <h4 class="font-bold text-sky-600 text-xs uppercase mb-2 tracking-wider">BACKGROUND</h4>
                        <p class="text-base text-slate-600 leading-relaxed">
                            Especialista Cibersegurança + Cloud (AWS/GCP). Experiência: SIEM/XDR setor público (MPAP)
                        </p>
                    </div>
                    <div class="mt-auto pt-4 border-t border-sky-200">
                        <h4 class="font-bold text-sky-600 text-xs uppercase mb-1 tracking-wider">PAPEL</h4>
                        <p class="text-sm text-slate-700 font-medium">
                            Arquitetura plataforma e Motor de Tradução
                        </p>
                    </div>
                </div>

                <!-- Col 2 -->
                <div class="bg-sky-50 rounded-xl p-8 border-t-[6px] border-sky-400 shadow-sm flex flex-col h-full">
                    <h3 class="text-sky-600 font-bold uppercase text-sm tracking-widest mb-2">ESPECIALISTA</h3>
                    <div class="text-3xl font-black text-slate-800 mb-6">CSO</div>
                    
                    <div class="mb-6 flex-1">
                        <h4 class="font-bold text-sky-600 text-xs uppercase mb-2 tracking-wider">BACKGROUND</h4>
                        <p class="text-base text-slate-600 leading-relaxed">
                            Carreira GRC (Governança, Risco, Conformidade). 5 anos ambientes críticos (TJAP)
                        </p>
                    </div>
                    <div class="mt-auto pt-4 border-t border-sky-200">
                        <h4 class="font-bold text-sky-600 text-xs uppercase mb-1 tracking-wider">PAPEL</h4>
                        <p class="text-sm text-slate-700 font-medium">
                            Inteligência de segurança e validação
                        </p>
                    </div>
                </div>

                <!-- Col 3 -->
                <div class="bg-sky-50 rounded-xl p-8 border-t-[6px] border-sky-400 shadow-sm flex flex-col h-full">
                    <h3 class="text-sky-600 font-bold uppercase text-sm tracking-widest mb-2">SÓCIO ADMIN</h3>
                    <div class="text-3xl font-black text-slate-800 mb-6">CEO</div>
                    
                    <div class="mb-6 flex-1">
                        <h4 class="font-bold text-sky-600 text-xs uppercase mb-2 tracking-wider">BACKGROUND</h4>
                        <p class="text-base text-slate-600 leading-relaxed">
                            Formação: Administração + Redes de Computadores
                        </p>
                    </div>
                    <div class="mt-auto pt-4 border-t border-sky-200">
                        <h4 class="font-bold text-sky-600 text-xs uppercase mb-1 tracking-wider">PAPEL</h4>
                        <p class="text-sm text-slate-700 font-medium">
                            Gestão, go-to-market, parcerias estratégicas
                        </p>
                    </div>
                </div>
            </div>

            <!-- Complementarity Box -->
            <div class="bg-[#FFF3E0] rounded-xl p-6 border-l-[8px] border-orange-300 mb-auto">
                <h4 class="font-bold text-orange-500 text-sm uppercase mb-2 tracking-wider">COMPLEMENTARIDADE</h4>
                <p class="text-slate-800 text-base font-medium leading-relaxed">
                    <strong class="text-orange-600">Técnico + Segurança + Gestão/Comercial.</strong> Conhecimento profundo do problema (trabalharam em instituições que enfrentam isso). Entendimento do ecossistema empresarial amapaense.
                </p>
            </div>

            <!-- Footer -->
            <div class="bg-[#0288D1] text-white py-4 px-6 rounded-lg text-center text-base font-bold shadow-md mt-6">
                Esta combinação de expertise técnica profunda + vivência do problema real + conhecimento do mercado local é rara e difícil de replicar
            </div>
        </div>
    </div>`,

    // SLIDE 11: RECURSOS
    `<div class="slide" data-slide="11">
        <div class="slide-container bg-white">
            <div class="mb-4 shrink-0">
                <h2 class="text-5xl font-extrabold tracking-tight text-slate-900">Uso dos Recursos</h2>
                <p class="text-xl mt-2 font-medium text-purple-800">R$ 80.000 de subvenção alocados estrategicamente</p>
            </div>
            
            <div class="grid grid-cols-2 gap-8 h-[70%] mb-8">
                
                <!-- Box 1: Infra -->
                <div class="bg-[#F3E5F5] rounded-r-2xl rounded-l-lg p-6 relative border border-purple-100 flex flex-col border-l-[8px] border-l-[#7B1FA2]">
                    <div class="absolute top-6 right-8 font-black text-4xl text-[#7B1FA2]">40%</div>
                    <h3 class="text-[#7B1FA2] font-bold text-2xl mb-2">Infraestrutura</h3>
                    <div class="text-4xl font-black text-slate-900 mb-6">R$ 32.000</div>
                    <ul class="space-y-3 text-base text-slate-700 font-bold">
                        <li class="flex items-center"><span class="w-2 h-2 bg-[#7B1FA2] rounded-full mr-3"></span>Cloud AWS/GCP para 100 clientes</li>
                        <li class="flex items-center"><span class="w-2 h-2 bg-[#7B1FA2] rounded-full mr-3"></span>Licenças scanners profissionais</li>
                        <li class="flex items-center"><span class="w-2 h-2 bg-[#7B1FA2] rounded-full mr-3"></span>Storage, CDN, processamento</li>
                    </ul>
                </div>

                <!-- Box 2: Dev -->
                <div class="bg-[#F3E5F5] rounded-r-2xl rounded-l-lg p-6 relative border border-purple-100 flex flex-col border-l-[8px] border-l-[#7B1FA2]">
                    <div class="absolute top-6 right-8 font-black text-4xl text-[#7B1FA2]">30%</div>
                    <h3 class="text-[#7B1FA2] font-bold text-2xl mb-2">Desenvolvimento</h3>
                    <div class="text-4xl font-black text-slate-900 mb-6">R$ 24.000</div>
                    <ul class="space-y-3 text-base text-slate-700 font-bold">
                        <li class="flex items-center"><span class="w-2 h-2 bg-[#7B1FA2] rounded-full mr-3"></span>Pró-labore desenvolvedores (8 meses)</li>
                        <li class="flex items-center"><span class="w-2 h-2 bg-[#7B1FA2] rounded-full mr-3"></span>Motor de Tradução v2.0</li>
                        <li class="flex items-center"><span class="w-2 h-2 bg-[#7B1FA2] rounded-full mr-3"></span>Dashboard refinado com feedback</li>
                    </ul>
                </div>

                <!-- Box 3: GTM -->
                <div class="bg-[#F3E5F5] rounded-r-2xl rounded-l-lg p-6 relative border border-purple-100 flex flex-col border-l-[8px] border-l-[#7B1FA2]">
                    <div class="absolute top-6 right-8 font-black text-4xl text-[#7B1FA2]">20%</div>
                    <h3 class="text-[#7B1FA2] font-bold text-2xl mb-2">Go-to-Market</h3>
                    <div class="text-4xl font-black text-slate-900 mb-6">R$ 16.000</div>
                    <ul class="space-y-3 text-base text-slate-700 font-bold">
                        <li class="flex items-center"><span class="w-2 h-2 bg-[#7B1FA2] rounded-full mr-3"></span>Workshops SEBRAE (4x)</li>
                        <li class="flex items-center"><span class="w-2 h-2 bg-[#7B1FA2] rounded-full mr-3"></span>Marketing digital regional</li>
                        <li class="flex items-center"><span class="w-2 h-2 bg-[#7B1FA2] rounded-full mr-3"></span>Conteúdo educativo (vídeos, ebooks)</li>
                        <li class="flex items-center"><span class="w-2 h-2 bg-[#7B1FA2] rounded-full mr-3"></span>Evento lançamento</li>
                    </ul>
                </div>

                <!-- Box 4: Ops -->
                <div class="bg-[#F3E5F5] rounded-r-2xl rounded-l-lg p-6 relative border border-purple-100 flex flex-col border-l-[8px] border-l-[#7B1FA2]">
                    <div class="absolute top-6 right-8 font-black text-4xl text-[#7B1FA2]">10%</div>
                    <h3 class="text-[#7B1FA2] font-bold text-2xl mb-2">Operação</h3>
                    <div class="text-4xl font-black text-slate-900 mb-6">R$ 8.000</div>
                    <ul class="space-y-3 text-base text-slate-700 font-bold">
                        <li class="flex items-center"><span class="w-2 h-2 bg-[#7B1FA2] rounded-full mr-3"></span>Contabilidade (12 meses)</li>
                        <li class="flex items-center"><span class="w-2 h-2 bg-[#7B1FA2] rounded-full mr-3"></span>Jurídico (contratos, LGPD)</li>
                        <li class="flex items-center"><span class="w-2 h-2 bg-[#7B1FA2] rounded-full mr-3"></span>Ferramentas gestão</li>
                    </ul>
                </div>

            </div>
            
            <div class="bg-[#7B1FA2] text-white font-bold text-2xl p-4 rounded-xl flex justify-between items-center shadow-lg mt-auto mb-2">
                <span class="tracking-widest">TOTAL SUBVENÇÃO</span>
                <span class="text-3xl">R$ 80.000</span>
            </div>
            <div class="text-center text-purple-800 font-bold text-sm uppercase tracking-widest">PRAZO DE EXECUÇÃO: 12 MESES</div>
        </div>
    </div>`,

    // SLIDE 12: ROADMAP
    `<div class="slide" data-slide="12">
        <div class="slide-container bg-white">
            <div class="mb-4 shrink-0">
                <h2 class="text-5xl font-extrabold tracking-tight text-slate-900">Roadmap 12 Meses</h2>
                <p class="text-xl mt-2 font-medium text-teal-600">Execução disciplinada com entregas mensuráveis</p>
            </div>
            
            <div class="grid grid-cols-2 gap-x-8 gap-y-6 h-[75%] mb-6">
                
                <!-- Q1 -->
                <div class="bg-[#E0F7FA] rounded-xl p-6 relative shadow-sm flex flex-col border-l-[8px] border-teal-500">
                    <div class="bg-teal-600 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg absolute -top-4 -left-4 border-[4px] border-white shadow-sm z-10">Q1</div>
                    
                    <div class="mb-3 ml-2">
                        <h3 class="text-teal-900 font-bold text-xl mb-1">Fundação</h3>
                        <p class="text-xs text-teal-700 font-bold uppercase tracking-widest">Meses 1-3</p>
                    </div>
                    
                    <ul class="space-y-2 text-sm text-slate-800 mb-3 flex-1 font-medium">
                        <li class="flex items-center"><i class="fas fa-check text-teal-600 mr-2 text-base"></i> Plataforma Beta estável</li>
                        <li class="flex items-center"><i class="fas fa-check text-teal-600 mr-2 text-base"></i> Primeiros clientes pagantes</li>
                        <li class="flex items-center"><i class="fas fa-check text-teal-600 mr-2 text-base"></i> Parcerias SEBRAE/FECOMÉRCIO formalizadas</li>
                    </ul>
                    
                    <div class="bg-teal-100 p-2 rounded-lg text-center border border-teal-200">
                        <div class="text-[10px] font-bold text-teal-900 uppercase tracking-wider">Meta: 12 clientes | MRR: R$ 4.164</div>
                    </div>
                </div>

                <!-- Q2 -->
                <div class="bg-[#E0F7FA] rounded-xl p-6 relative shadow-sm flex flex-col border-l-[8px] border-teal-500">
                    <div class="bg-teal-600 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg absolute -top-4 -left-4 border-[4px] border-white shadow-sm z-10">Q2</div>
                    
                    <div class="mb-3 ml-2">
                        <h3 class="text-teal-900 font-bold text-xl mb-1">Validação</h3>
                        <p class="text-xs text-teal-700 font-bold uppercase tracking-widest">Meses 4-6</p>
                    </div>
                    
                    <ul class="space-y-2 text-sm text-slate-800 mb-3 flex-1 font-medium">
                        <li class="flex items-center"><i class="fas fa-check text-teal-600 mr-2 text-base"></i> Motor Tradução v2.0 aprimorado</li>
                        <li class="flex items-center"><i class="fas fa-check text-teal-600 mr-2 text-base"></i> Workshops educativos iniciados</li>
                        <li class="flex items-center"><i class="fas fa-check text-teal-600 mr-2 text-base"></i> Primeiros casos sucesso documentados</li>
                    </ul>
                    
                    <div class="bg-teal-100 p-2 rounded-lg text-center border border-teal-200">
                        <div class="text-[10px] font-bold text-teal-900 uppercase tracking-wider">Meta: 25 clientes | MRR: R$ 8.675</div>
                    </div>
                </div>

                <!-- Q3 -->
                <div class="bg-[#E0F7FA] rounded-xl p-6 relative shadow-sm flex flex-col border-l-[8px] border-teal-500">
                    <div class="bg-teal-600 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg absolute -top-4 -left-4 border-[4px] border-white shadow-sm z-10">Q3</div>
                    
                    <div class="mb-3 ml-2">
                        <h3 class="text-teal-900 font-bold text-xl mb-1">Tração</h3>
                        <p class="text-xs text-teal-700 font-bold uppercase tracking-widest">Meses 7-9</p>
                    </div>
                    
                    <ul class="space-y-2 text-sm text-slate-800 mb-3 flex-1 font-medium">
                        <li class="flex items-center"><i class="fas fa-check text-teal-600 mr-2 text-base"></i> Base crescendo consistentemente</li>
                        <li class="flex items-center"><i class="fas fa-check text-teal-600 mr-2 text-base"></i> Marketing digital regional ativo</li>
                        <li class="flex items-center"><i class="fas fa-check text-teal-600 mr-2 text-base"></i> Dashboard refinado feedback usuários</li>
                    </ul>
                    
                    <div class="bg-teal-100 p-2 rounded-lg text-center border border-teal-200">
                        <div class="text-[10px] font-bold text-teal-900 uppercase tracking-wider">Meta: 35 clientes | MRR: R$ 12.145</div>
                    </div>
                </div>

                <!-- Q4 -->
                <div class="bg-[#E0F7FA] rounded-xl p-6 relative shadow-sm flex flex-col border-l-[8px] border-teal-500">
                    <div class="bg-teal-600 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg absolute -top-4 -left-4 border-[4px] border-white shadow-sm z-10">Q4</div>
                    
                    <div class="mb-3 ml-2">
                        <h3 class="text-teal-900 font-bold text-xl mb-1">Consolidação</h3>
                        <p class="text-xs text-teal-700 font-bold uppercase tracking-widest">Meses 10-12</p>
                    </div>
                    
                    <ul class="space-y-2 text-sm text-slate-800 mb-3 flex-1 font-medium">
                        <li class="flex items-center"><i class="fas fa-check text-teal-600 mr-2 text-base"></i> Modelo negócio validado</li>
                        <li class="flex items-center"><i class="fas fa-check text-teal-600 mr-2 text-base"></i> Preparação expansão regional</li>
                        <li class="flex items-center"><i class="fas fa-check text-teal-600 mr-2 text-base"></i> Métricas produto/negócio consolidadas</li>
                    </ul>
                    
                    <div class="bg-teal-100 p-2 rounded-lg text-center border border-teal-200">
                        <div class="text-[10px] font-bold text-teal-900 uppercase tracking-wider">Meta: 45 clientes | MRR: R$ 15.615</div>
                    </div>
                </div>

            </div>

            <div class="bg-[#FFF3E0] border-l-[8px] border-orange-300 p-4 rounded-r-xl shadow-sm mt-auto">
                <h4 class="text-orange-600 font-bold text-sm uppercase mb-1 tracking-wide">CRITÉRIOS DE SUCESSO</h4>
                <p class="text-slate-800 text-sm font-medium">
                    NPS positivo • Unit economics validados • Plataforma escalável • Modelo replicável
                </p>
            </div>
        </div>
    </div>`,

    // SLIDE 13: FINAL
    `<div class="slide" data-slide="13">
        <div class="w-full h-full bg-[#050A14] flex flex-col items-center justify-center text-center relative overflow-hidden">
            <!-- Background Cyber Effect -->
            <div class="absolute inset-0 opacity-90" style="background: radial-gradient(circle at center, #0f172a 0%, #050A14 50%, black 100%);"></div>
            <div class="absolute w-[800px] h-[800px] bg-cyan-900/10 rounded-full blur-[120px] top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
            
            <div class="z-10 max-w-6xl px-8 h-full flex flex-col justify-center items-center">
                
                <!-- Logo Placeholder -->
                <div class="mb-10 relative group">
                    <div class="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 to-teal-500/20 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition duration-500"></div>
                    <div class="relative text-8xl text-cyan-400">
                        <i class="fas fa-shield-halved" style="filter: drop-shadow(0 0 20px rgba(6,182,212,0.5));"></i>
                    </div>
                </div>

                <div class="mb-12">
                    <h1 class="text-8xl font-black tracking-tighter drop-shadow-lg mb-2" style="background: linear-gradient(to bottom right, #67e8f9, #14b8a6); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
                        ESCUDO TUCUJU
                    </h1>
                    <p class="text-3xl text-slate-400 font-light tracking-widest uppercase">Cibersegurança que PMEs entendem</p>
                </div>
                
                <p class="text-white font-medium text-2xl mb-16 max-w-4xl mx-auto leading-relaxed text-slate-300">
                    Transformando proteção digital em vantagem competitiva <br/>para pequenos negócios do Amapá
                </p>

                <!-- Contact Boxes -->
                <div class="grid grid-cols-3 gap-8 mb-20 w-full max-w-5xl px-4">
                    <!-- Email Box -->
                    <div class="bg-[#0F172A]/80 border border-cyan-500/20 p-6 rounded-2xl hover:border-cyan-400/50 hover:bg-[#0F172A] transition-all transform hover:-translate-y-1 shadow-lg group backdrop-blur-md flex flex-col items-center justify-center">
                        <div class="flex items-center justify-center mb-3">
                            <i class="fas fa-envelope text-cyan-400 text-xl group-hover:text-cyan-300"></i>
                        </div>
                        <div class="text-cyan-500/70 text-[10px] font-bold uppercase mb-2 tracking-[0.2em]">EMAIL</div>
                        <div class="text-white text-xs font-medium break-all">contato@arthuraraujo.com.br</div>
                    </div>
                    
                    <!-- Phone Box -->
                    <div class="bg-[#0F172A]/80 border border-cyan-500/20 p-6 rounded-2xl hover:border-cyan-400/50 hover:bg-[#0F172A] transition-all transform hover:-translate-y-1 shadow-lg group backdrop-blur-md flex flex-col items-center justify-center">
                        <div class="flex items-center justify-center mb-3">
                            <i class="fas fa-phone text-cyan-400 text-xl group-hover:text-cyan-300"></i>
                        </div>
                        <div class="text-cyan-500/70 text-[10px] font-bold uppercase mb-2 tracking-[0.2em]">TELEFONE</div>
                        <div class="text-white text-lg font-medium">(96) 9125-0065</div>
                    </div>
                    
                    <!-- Location Box -->
                    <div class="bg-[#0F172A]/80 border border-cyan-500/20 p-6 rounded-2xl hover:border-cyan-400/50 hover:bg-[#0F172A] transition-all transform hover:-translate-y-1 shadow-lg group backdrop-blur-md flex flex-col items-center justify-center">
                        <div class="flex items-center justify-center mb-3">
                            <i class="fas fa-map-marker-alt text-cyan-400 text-xl group-hover:text-cyan-300"></i>
                        </div>
                        <div class="text-cyan-500/70 text-[10px] font-bold uppercase mb-2 tracking-[0.2em]">LOCALIZAÇÃO</div>
                        <div class="text-white text-lg font-medium">Macapá - AP</div>
                    </div>
                </div>

                <!-- Quote -->
                <div class="relative">
                    <div class="absolute -top-6 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-80"></div>
                    <div class="text-cyan-100/80 italic font-serif text-2xl tracking-wide">
                        "O Tucuju é pequeno, mas brilha forte na escuridão digital"
                    </div>
                </div>
            </div>
        </div>
    </div>`
];
