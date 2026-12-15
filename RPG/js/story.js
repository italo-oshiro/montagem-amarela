/* ==========================================================================
   story.js — Arquétipos, Itens, Pistas e Narrativa em 3 Atos
   "A Montagem Amarela" — Inspirado em O Rei de Amarelo
   ========================================================================== */

window.StoryData = {
  ATTR_LABELS: {
    raz: "Razão",
    per: "Percepção",
    von: "Vontade",
    fis: "Físico"
  },

  ARCHETYPES: [
    {
      id: "jornalista",
      name: "Jornalista",
      desc: "Acostumado a farejar mentiras em entrevistas e manter a calma sob pressão de prazos.",
      stats: { raz: 2, per: 3, von: 2, fis: 1 },
      maxHp: 10,
      maxSanity: 12,
      startItem: "gravador"
    },
    {
      id: "investigador",
      name: "Investigador Particular",
      desc: "Experiente em invasões noturnas, leitura de ambientes hostis e confrontos físicos.",
      stats: { raz: 1, per: 3, von: 1, fis: 3 },
      maxHp: 14,
      maxSanity: 10,
      startItem: "lanterna"
    },
    {
      id: "bibliotecario",
      name: "Bibliotecário",
      desc: "Conhecedor de edições raras, simbolismo oculto e disciplinado contra distrações mentais.",
      stats: { raz: 3, per: 1, von: 3, fis: 1 },
      maxHp: 10,
      maxSanity: 14,
      startItem: "notas_edicoes"
    }
  ],

  ITEMS: {
    gravador: {
      id: "gravador",
      name: "Gravador Digital",
      desc: "Um gravador de bolso com microfone direcional. Ótimo para captar sussurros e contradições.",
      effect: "+2 em testes de Percepção ou Razão envolvendo áudios e depoimentos."
    },
    lanterna: {
      id: "lanterna",
      name: "Lanterna Tática",
      desc: "Corpo de alumínio pesado e feixe de LED intenso. Ilumina cantos mortos e serve como defesa.",
      effect: "+2 em testes em áreas escuras ou confrontos físicos."
    },
    notas_edicoes: {
      id: "notas_edicoes",
      name: "Notas sobre Edições Proibidas",
      desc: "Fichas catalográficas sobre a peça 'O Rei de Amarelo' e seus gatilhos psicológicos.",
      effect: "+2 em testes de Razão e Vontade ao lidar com o texto da peça."
    },
    chave_camarim: {
      id: "chave_camarim",
      name: "Chave Mestra da Coxia",
      desc: "Chave de latão frio com etiqueta amarelada onde se lê 'Direção / Camarins'.",
      effect: "Abre portas trancadas nos bastidores sem precisar forçar."
    },
    fita_ensaio: {
      id: "fita_ensaio",
      name: "Fita MiniDV — 'Ensaio 04'",
      desc: "Etiqueta escrita à mão por Lucas: 'NÃO RODAR SEM FILTRO — O som não vem das caixas'.",
      effect: "Item de evidência ligado aos ensaios clandestinos."
    },
    mascara_palida: {
      id: "mascara_palida",
      name: "Máscara Pálida Quebrada",
      desc: "Uma máscara teatral de porcelana rachada ao meio. Parece fria demais ao toque.",
      effect: "+2 em Vontade contra a influência do palco no clímax."
    },
    pe_de_cabra: {
      id: "pe_de_cabra",
      name: "Pé de Cabra Curto",
      desc: "Ferramenta de manutenção de palco com marcas recentes de tinta amarela.",
      effect: "+2 em testes de Físico em arrombamentos e combate."
    },
    chave_fossa: {
      id: "chave_fossa",
      name: "Chave da Fossa da Orquestra",
      desc: "Chave de ferro oxidada presa a uma etiqueta de couro chamuscada: '1994 — Orquestra'.",
      effect: "Abre a porta lacrada da antiga Fossa da Orquestra sob o proscênio."
    },
    kit_socorro: {
      id: "kit_socorro",
      name: "Estojo de Primeiros Socorros",
      desc: "Bandagens estéreis, antisséptico e sais de amônia guardados no camarim do elenco.",
      effect: "+2 em testes de Físico ou Vontade para resistir a ferimentos e choque."
    },
    filtro_acustico: {
      id: "filtro_acustico",
      name: "Oscilador de Contra-Fase",
      desc: "Protótipo montado por Lucas para cancelar ondas de infrassom de 18Hz em ambientes fechados.",
      effect: "+2 em testes de Vontade ou Razão contra o sistema de som no Ato III."
    }
  },

  CLUES: {
    pista_contrato: {
      id: "pista_contrato",
      name: "Contrato de Locação Clandestino",
      desc: "Documento assinado por Henrique Valença usando empresa fantasma. O Galpão 7 está interditado pela prefeitura, e o ensaio de hoje não consta em nenhum registro cultural."
    },
    pista_diario_lucas: {
      id: "pista_diario_lucas",
      name: "Logs de Áudio de Lucas Andrade",
      desc: "Lucas descobriu que o diretor injetava subfrequências de 18Hz no sistema de som durante os ensaios do Ato II para induzir dissociação e pânico no elenco."
    },
    pista_roteiro_anotado: {
      id: "pista_roteiro_anotado",
      name: "Páginas Rasgadas do Segundo Ato",
      desc: "Margens rabiscadas com o Sinal Amarelo e datas: Valença planeja trancar convidados selecionados na estreia privada desta noite e forçar a leitura coletiva."
    },
    pista_camara_oculta: {
      id: "pista_camara_oculta",
      name: "Registro de CFTV — Quinta-feira, 23h40",
      desc: "A câmera de serviço mostra Mateus, o contrarregra, e Henrique Valença arrastando Lucas desacordado em direção ao alçapão do porão."
    },
    pista_incendio_1994: {
      id: "pista_incendio_1994",
      name: "Recorte de Jornal — Incêndio de 1994",
      desc: "Matéria de novembro de 1994: a primeira montagem de 'O Rei de Amarelo' no Teatro Cassilda terminou em histeria coletiva e incêndio. Três pessoas morreram na fossa da orquestra."
    },
    pista_sobrevivente_elena: {
      id: "pista_sobrevivente_elena",
      name: "Depoimento de Elena Vasconcelos",
      desc: "Sobrevivente da tragédia de 1994, Elena revela que o contrarregra Mateus é irmão de uma das vítimas e foi manipulado por Valença com promessas de 'reencontro' no Segundo Ato."
    },
    pista_protocolo_hali: {
      id: "pista_protocolo_hali",
      name: "Caderno de Experimento — Projeto Hali",
      desc: "Anotações místico-científicas de Valença ligando o incêndio de 1994 ao ensaio atual: ele usa ressonância de 18Hz e o texto proibido para tentar 'abrir' Carcosa na mente da plateia."
    }
  },

  SCENES: {
    /* ======================================================================
       ATO I — OS BASTIDORES
       ====================================================================== */
    intro_entrada: {
      act: "ATO I",
      location: "Entrada do Galpão 7 · Rua das Oficinas",
      text: `
        <p>A garoa fina de novembro escorre pela fachada descascada do antigo <strong>Galpão 7</strong>. Na parede de tijolos, cartazes amarelados pela umidade anunciam em letras sombrias: <em>“O REI DE AMARELO — ENSAIO GERAL FECHADO”</em>.</p>
        <p>Você verifica a última mensagem de <strong>Lucas Andrade</strong> no celular antes de o sinal cair para zero barras: <em>“Não é só teatro. Ele mexeu no Segundo Ato. Se eu não sair até meia-noite, vem me buscar.”</em></p>
        <p>O cadeado do portão lateral está serrado, deixando uma fresta para o saguão escuro.</p>
      `,
      choices: [
        {
          label: "Examinar o saguão pela fresta antes de entrar",
          check: { attr: "per", dc: 11, success: "saguao_observado", fail: "saguao_emboscada_leve" }
        },
        {
          label: "Empurrar o portão e entrar direto no saguão",
          next: "saguao_principal"
        }
      ]
    },

    saguao_observado: {
      act: "ATO I",
      location: "Saguão de Entrada",
      onEnter: { addClue: "pista_contrato" },
      text: `
        <p>Você aguarda seus olhos se acostumarem à penumbra. Pegadas recentes de barro cruzam o piso até o balcão da bilheteria, onde há papéis espalhados às pressas.</p>
        <p>Sem chamar atenção, você recolhe um documento dobrado atrás do vidro estilhaçado: é um <strong>contrato de locação clandestino</strong> assinado por Henrique Valença, provando que o galpão deveria estar lacrado.</p>
      `,
      choices: [
        { label: "Avançar para o centro do saguão", next: "saguao_principal" }
      ]
    },

    saguao_emboscada_leve: {
      act: "ATO I",
      location: "Saguão de Entrada",
      onEnter: { sanity: -1, feedback: "A escuridão parece observar de volta. (-1 Sanidade)" },
      text: `
        <p>Ao espiar pela fresta, um reflexo súbito de pano amarelo cruza seu campo de visão. Quando você pisca, há apenas um cabideiro vazio balançando sem vento algum.</p>
        <p>Seu pulso acelera antes mesmo de você cruzar a soleira.</p>
      `,
      choices: [
        { label: "Seguir para o centro do saguão", next: "saguao_principal" }
      ]
    },

    saguao_principal: {
      act: "ATO I",
      location: "Saguão do Teatro Cassilda",
      text: `
        <p>O interior cheira a mofo, verniz velho e ozônio elétrico. Lâmpadas de emergência lançam um brilho âmbar sobre poltronas empilhadas. Ao fundo, uma cortina pesada leva à plateia, onde alguém murmura em voz baixa.</p>
        <p>À esquerda, uma escada estreita sobe para a <strong>Cabine de Som</strong>. Junto à entrada, a <strong>Bilheteria Antiga</strong> guarda arquivos empoeirados e uma escada para a galeria superior. À direita, uma placa apagada indica a <strong>Coxia e Bastidores</strong>.</p>
      `,
      choices: [
        { label: "Aproximar-se da figura sentada na plateia", next: "encontro_clara", hideIfFlag: "visitou_clara" },
        { label: "Vasculhar a Bilheteria Antiga e a Galeria Superior", next: "bilheteria_antiga", hideIfFlag: "visitou_bilheteria" },
        { label: "Subir até a Cabine de Som onde Lucas trabalhava", next: "cabine_som", hideIfFlag: "visitou_cabine" },
        { label: "Ir direto pelo corredor da Coxia e Bastidores", next: "corredor_bastidores" }
      ]
    },

    encontro_clara: {
      act: "ATO I",
      location: "Plateia Escura",
      text: `
        <p>Encolhida na terceira fileira está <strong>Clara</strong>, a atriz principal. Ela ainda veste um figurino pálido de seda rasgada e repete um trecho com a voz rouca:</p>
        <blockquote>“Cassilda ainda espera junto ao <span class="glitch-word" data-glitch="lago negro">Lago de Hali</span>... mas o <span class="glitch-word" data-glitch="Rei">diretor</span> disse que hoje ninguém sai antes das cortinas caírem.”</blockquote>
        <p>Quando você pergunta por Lucas, os olhos dela tremem.</p>
      `,
      choices: [
        {
          label: "Analisar as contradições de Clara e gravar/observar seus tiques",
          check: { attr: "per", dc: 12, bonusItem: "gravador", success: "clara_confissao", fail: "clara_alerta" }
        },
        {
          label: "Manter a firmeza e exigir saber onde Lucas foi levado",
          check: { attr: "von", dc: 12, success: "clara_revela_chave", fail: "clara_alerta" }
        }
      ]
    },

    clara_confissao: {
      act: "ATO I",
      location: "Plateia Escura",
      onEnter: {
        addItem: "chave_camarim",
        setFlag: ["visitou_clara", "clara_aliada"],
        feedback: "Item obtido: Chave Mestra da Coxia · Clara agora confia em você."
      },
      text: `
        <p>Você percebe que Clara não está apenas atuando — suas pupilas estão dilatadas e ela olha com pavor para as caixas de som acima do palco. Você abaixa o tom de voz, desliga a luz direta sobre o rosto dela e a ajuda a respirar fundo.</p>
        <p><em>“Ele descobriu o que o som fazia com a gente na quinta-feira”</em>, ela sussurra, pressionando uma <strong>chave de latão</strong> na sua mão. <em>“Henrique disse que ele precisava ensaiar em silêncio no porão. Eu vou esperar perto da saída lateral — se você cortar o som no palco, eu ajudo a tirar os outros.”</em></p>
      `,
      choices: [
        { label: "Voltar ao Saguão para explorar outra ala", next: "saguao_principal" },
        { label: "Seguir direto para a Coxia e Bastidores", next: "corredor_bastidores" }
      ]
    },

    clara_revela_chave: {
      act: "ATO I",
      location: "Plateia Escura",
      onEnter: {
        addItem: "chave_camarim",
        setFlag: "visitou_clara",
        feedback: "Item obtido: Chave Mestra da Coxia"
      },
      text: `
        <p>Sua voz firme rompe momentaneamente o transe da atriz. Clara recua assustada pela saída lateral, deixando cair uma <strong>chave mestra</strong> com etiqueta dos camarins.</p>
        <p><em>“Não leia as páginas amarelas!”</em>, ela grita antes de sumir no corredor.</p>
      `,
      choices: [
        { label: "Voltar ao Saguão para explorar outra ala", next: "saguao_principal" },
        { label: "Recolher a chave e seguir para os Bastidores", next: "corredor_bastidores" }
      ]
    },

    clara_alerta: {
      act: "ATO I",
      location: "Plateia Escura",
      onEnter: {
        sanity: -2,
        setFlag: "visitou_clara",
        feedback: "A risada dela ecoa nas suas têmporas. (-2 Sanidade)"
      },
      text: `
        <p>Clara começa a rir — um som seco e descompassado que parece multiplicado pelos alto-falantes da sala. <em>“Você já tem a sua fala!”</em>, ela aponta antes de correr para os fundos.</p>
        <p>Portas batem à distância. Alguém sabe que você está aqui.</p>
      `,
      choices: [
        { label: "Voltar ao Saguão antes de avançar", next: "saguao_principal" },
        { label: "Avançar com cautela para os Bastidores", next: "corredor_bastidores" }
      ]
    },

    bilheteria_antiga: {
      act: "ATO I",
      location: "Bilheteria Antiga · Galpão 7",
      onEnter: { setFlag: "visitou_bilheteria" },
      text: `
        <p>Atrás do balcão de vidro quebrado, fichários metálicos de décadas atrás foram revirados recentemente. Entre os papéis há um recorte de jornal plastificado de <strong>1994</strong> sobre a última vez que este teatro funcionou.</p>
        <p>Do andar de cima, na <strong>Galeria Superior</strong>, você ouve o rangido cuidadoso de passos que param assim que você olha para a escada.</p>
      `,
      choices: [
        {
          label: "Examinar o recorte de 1994 e os registros antigos da bilheteria",
          check: { attr: "raz", dc: 11, bonusItem: "notas_edicoes", success: "bilheteria_recorte", fail: "bilheteria_poeira" }
        },
        {
          label: "Subir silenciosamente até a Galeria Superior para ver quem está lá",
          next: "galeria_superior"
        }
      ]
    },

    bilheteria_recorte: {
      act: "ATO I",
      location: "Bilheteria Antiga",
      onEnter: {
        addClue: "pista_incendio_1994",
        feedback: "Pista obtida: Recorte de Jornal — Incêndio de 1994"
      },
      text: `
        <p>Você recolhe o recorte de jornal de novembro de 1994: a estreia de <em>O Rei de Amarelo</em> no antigo Teatro Cassilda terminou em surto coletivo e incêndio na fossa da orquestra. Três pessoas morreram antes que os bombeiros chegassem.</p>
        <p>No verso do recorte, alguém anotou à caneta vermelha: <em>“Valença voltou para terminar o ensaio.”</em></p>
      `,
      choices: [
        { label: "Subir até a Galeria Superior", next: "galeria_superior" },
        { label: "Voltar ao Saguão Principal", next: "saguao_principal" }
      ]
    },

    bilheteria_poeira: {
      act: "ATO I",
      location: "Bilheteria Antiga",
      onEnter: {
        addClue: "pista_incendio_1994",
        sanity: -1,
        feedback: "Uma fotografia queimada cai do arquivo. (-1 Sanidade)"
      },
      text: `
        <p>Ao puxar a pasta emperrada, uma fotografia carbonizada de 1994 escorrega até seus pés — os rostos do elenco antigo foram riscados com tinta amarela. Você guarda o recorte de jornal anexado e recupera o fôlego.</p>
      `,
      choices: [
        { label: "Subir até a Galeria Superior", next: "galeria_superior" },
        { label: "Voltar ao Saguão Principal", next: "saguao_principal" }
      ]
    },

    galeria_superior: {
      act: "ATO I",
      location: "Galeria Superior · Balcão",
      text: `
        <p>Escondida atrás de uma coluna descascada está uma mulher de cabelos grisalhos segurando um molho de chaves antigas e um exemplar chamuscado de programa teatral. Ela recua na defensiva quando você se aproxima.</p>
        <p><em>“Não dê mais um passo”</em>, ela avisa em voz baixa. <em>“Se você trabalha para o Henrique Valença, já devia saber o que aconteceu aqui em 94.”</em></p>
      `,
      choices: [
        {
          label: "Identificar-se como quem procura Lucas e convencê-la a compartilhar o que sabe",
          check: { attr: "von", dc: 12, bonusItem: "gravador", success: "galeria_elena_confia", fail: "galeria_elena_recua" }
        },
        {
          label: "Observar a chave oxidada na mão dela e tomá-la antes que ela fuja",
          check: { attr: "fis", dc: 12, success: "galeria_chave_tomada", fail: "galeria_elena_recua" }
        }
      ]
    },

    galeria_elena_confia: {
      act: "ATO I",
      location: "Galeria Superior",
      onEnter: {
        addClue: "pista_sobrevivente_elena",
        addItem: "chave_fossa",
        setFlag: ["elena_confia", "verdade_1994"],
        feedback: "Pista e item obtidos: Depoimento de Elena + Chave da Fossa"
      },
      text: `
        <p>Elena relaxa os ombros ao ouvir o nome de Lucas. <em>“Ele foi o único da equipe nova que veio me perguntar sobre o incêndio de 1994”</em>, diz ela, entregando a <strong>Chave da Fossa da Orquestra</strong>.</p>
        <p><em>“O contrarregra lá embaixo se chama Mateus. A irmã dele morreu naquele incêndio. Valença convenceu o rapaz de que o Segundo Ato pode trazê-la de volta. Use essa verdade se cruzar com ele — e desça à fossa antiga.”</em></p>
      `,
      choices: [
        { label: "Voltar ao Saguão Principal", next: "saguao_principal" },
        { label: "Seguir direto para os Bastidores", next: "corredor_bastidores" }
      ]
    },

    galeria_chave_tomada: {
      act: "ATO I",
      location: "Galeria Superior",
      onEnter: {
        addItem: "chave_fossa",
        sanity: -1,
        feedback: "Você toma a Chave da Fossa, mas perde a confiança de Elena. (-1 Sanidade)"
      },
      text: `
        <p>Você avança rápido e arranca a chave de ferro das mãos dela antes que ela desapareça pela escada de incêndio. <em>“Você é igual a ele!”</em>, ela grita da sombra antes de trancar a porta externa.</p>
      `,
      choices: [
        { label: "Voltar ao Saguão Principal", next: "saguao_principal" },
        { label: "Seguir direto para os Bastidores", next: "corredor_bastidores" }
      ]
    },

    galeria_elena_recua: {
      act: "ATO I",
      location: "Galeria Superior",
      onEnter: {
        sanity: -1,
        feedback: "Elena foge pela escada externa deixando apenas um aviso. (-1 Sanidade)"
      },
      text: `
        <p>Desconfiada, a mulher recua até a porta de incêndio. <em>“Procure a fossa de 94 sob o palco antes das dez. Se não parar o som, todos vão queimar de novo.”</em> Ela desaparece na garoa lá fora.</p>
      `,
      choices: [
        { label: "Voltar ao Saguão Principal", next: "saguao_principal" },
        { label: "Descer para os Bastidores", next: "corredor_bastidores" }
      ]
    },

    cabine_som: {
      act: "ATO I",
      location: "Cabine de Som e Iluminação",
      onEnter: {
        addItem: "fita_ensaio",
        setFlag: "visitou_cabine",
        feedback: "Item obtido: Fita MiniDV — 'Ensaio 04'"
      },
      text: `
        <p>A cabine envidraçada domina todo o teatro. O console de áudio está ligado, emitindo uma vibração quase inaudível que faz seus dentes formigarem. Sobre a mesa, você encontra uma <strong>Fita MiniDV</strong> etiquetada por Lucas e um notebook travado em gráficos de onda.</p>
      `,
      choices: [
        {
          label: "Analisar os gráficos e desligar o transmissor de subfrequência",
          check: { attr: "raz", dc: 12, bonusItem: "gravador", success: "cabine_sucesso", fail: "cabine_falha" }
        },
        {
          label: "Pegar a fita e descer antes que alguém apareça",
          next: "corredor_bastidores"
        }
      ]
    },

    cabine_sucesso: {
      act: "ATO I",
      location: "Cabine de Som e Iluminação",
      onEnter: { addClue: "pista_diario_lucas", feedback: "Pista obtida: Logs de Áudio de Lucas Andrade" },
      text: `
        <p>Você corta o canal auxiliar e abre o diário técnico de Lucas na tela. Os registros são claros: Henrique Valença programou ondas de 18Hz — infrassom conhecido por provocar pavor e alucinações visuais — sincronizadas com a leitura do Segundo Ato. Há também uma nota sobre um <em>oscilador de contra-fase</em> escondido na fossa da orquestra.</p>
        <p>O silêncio repentino na cabine traz um alívio imediato.</p>
      `,
      choices: [
        { label: "Voltar ao Saguão Principal", next: "saguao_principal" },
        { label: "Descer para os Bastidores", next: "corredor_bastidores" }
      ]
    },

    cabine_falha: {
      act: "ATO I",
      location: "Cabine de Som e Iluminação",
      onEnter: { sanity: -2, feedback: "Um pico de microfonia atinge seus ouvidos. (-2 Sanidade)" },
      text: `
        <p>Você aperta o botão errado; as caixas de som do teatro soltam um estalo grave que faz a vidraça vibrar. Você desliga tudo no disjuntor, mas a tontura permanece enquanto desce as escadas.</p>
      `,
      choices: [
        { label: "Voltar ao Saguão Principal", next: "saguao_principal" },
        { label: "Seguir para os Bastidores", next: "corredor_bastidores" }
      ]
    },

    /* ======================================================================
       ATO II — O ROTEIRO PROIBIDO
       ====================================================================== */
    corredor_bastidores: {
      act: "ATO II",
      location: "Corredor da Coxia",
      text: `
        <p>O corredor dos bastidores é estreito e sufocante. Lâmpadas fluorescentes piscam em ritmo irregular. Nas paredes, alguém pintou <span class="glitch-word" data-glitch="o Sinal Amarelo">setas de marcação</span> com fita isolante.</p>
        <p>Ao longo do corredor ficam o <strong>Camarim da Direção</strong>, o <strong>Camarim do Elenco</strong> (de onde vêm batidas abafadas), a <strong>Sala de Vigilância</strong>, uma porta de ferro marcada <strong>Fossa 1994</strong> e a escadaria úmida que desce para o <strong>Porão de Cenários</strong>.</p>
      `,
      choices: [
        {
          label: "Abrir o Camarim da Direção com a Chave Mestra",
          requireItem: "chave_camarim",
          hideIfFlag: "visitou_camarim_diretor",
          next: "camarim_diretor"
        },
        {
          label: "Forçar a fechadura do Camarim da Direção",
          hideIfItem: "chave_camarim",
          hideIfFlag: "visitou_camarim_diretor",
          check: { attr: "fis", dc: 13, bonusItem: "pe_de_cabra", success: "camarim_diretor", fail: "camarim_barulho" }
        },
        {
          label: "Verificar as batidas no Camarim do Elenco",
          hideIfFlag: "visitou_camarim_elenco",
          next: "camarim_elenco"
        },
        {
          label: "Entrar na Sala de Vigilância e Arquivos",
          hideIfFlag: "visitou_arquivos",
          next: "sala_arquivos"
        },
        {
          label: "Destrancar a Fossa da Orquestra (1994)",
          requireItem: "chave_fossa",
          hideIfFlag: "visitou_fossa",
          next: "fossa_orquestra"
        },
        {
          label: "Forçar a porta de ferro da Fossa da Orquestra",
          hideIfItem: "chave_fossa",
          hideIfFlag: "visitou_fossa",
          check: { attr: "fis", dc: 14, bonusItem: "pe_de_cabra", success: "fossa_orquestra", fail: "fossa_trancada" }
        },
        {
          label: "Descer direto ao Porão de Cenários",
          next: "porao_cenarios"
        }
      ]
    },

    camarim_elenco: {
      act: "ATO II",
      location: "Camarim do Elenco",
      onEnter: { setFlag: "visitou_camarim_elenco" },
      text: `
        <p>A porta está travada por fora com uma cadeira encostada. Ao removê-la, você encontra <strong>Rafael Monteiro</strong>, um dos atores coadjuvantes, encolhido sob a bancada de maquiagem com os ouvidos tapados.</p>
        <p><em>“O contrarregra me trancou aqui porque eu me recusei a ler a última página!”</em>, ele ofega, apontando para um estojo de primeiros socorros na prateleira. <em>“Se você me tirar daqui agora, eu corro até a avenida e chamo reforço policial!”</em></p>
      `,
      choices: [
        {
          label: "Acalmar Rafael, dar o estojo de emergência para checar ferimentos e guiá-lo até a saída lateral",
          check: { attr: "von", dc: 11, bonusItem: "kit_socorro", success: "camarim_elenco_salvo", fail: "camarim_elenco_atraso" }
        },
        {
          label: "Pegar apenas o Estojo de Primeiros Socorros e mandá-lo esperar trancado até acabar",
          next: "camarim_elenco_abandonado"
        }
      ]
    },

    camarim_elenco_salvo: {
      act: "ATO II",
      location: "Saída Lateral da Coxia",
      onEnter: {
        addItem: "kit_socorro",
        hp: 2,
        setFlag: "rafael_salvo",
        feedback: "Rafael resgatado! (+2 Vida · Item obtido: Estojo de Primeiros Socorros)"
      },
      text: `
        <p>Você limpa um corte no braço com o estojo, garante que o corredor está livre e escolta Rafael até a porta de emergência. Antes de sair para a chuva, ele aperta sua mão: <em>“Vou trazer a polícia para o portão principal. Aguente firme!”</em></p>
      `,
      choices: [
        { label: "Retornar ao Corredor da Coxia", next: "corredor_bastidores" },
        { label: "Descer ao Porão de Cenários", next: "porao_cenarios" }
      ]
    },

    camarim_elenco_atraso: {
      act: "ATO II",
      location: "Camarim do Elenco",
      onEnter: {
        addItem: "kit_socorro",
        sanity: -1,
        setFlag: "rafael_salvo",
        feedback: "Rafael escapa em pânico, mas o tempo perdido pesa nos nervos. (-1 Sanidade)"
      },
      text: `
        <p>Rafael entra em pânico com o zumbido distante das caixas de som e dispara pelo corredor antes que você consiga orientá-lo direito. Ele consegue alcançar a saída lateral, deixando o estojo médico para trás.</p>
      `,
      choices: [
        { label: "Retornar ao Corredor da Coxia", next: "corredor_bastidores" },
        { label: "Descer ao Porão de Cenários", next: "porao_cenarios" }
      ]
    },

    camarim_elenco_abandonado: {
      act: "ATO II",
      location: "Camarim do Elenco",
      onEnter: {
        addItem: "kit_socorro",
        sanity: -1,
        feedback: "Você recolhe o estojo e tranca Rafael lá dentro. (-1 Sanidade)"
      },
      text: `
        <p>Você decide não correr o risco de escoltar alguém em pânico. Pega o estojo de primeiros socorros e fecha a porta novamente. Os protestos abafados de Rafael ficam para trás.</p>
      `,
      choices: [
        { label: "Retornar ao Corredor da Coxia", next: "corredor_bastidores" },
        { label: "Descer ao Porão de Cenários", next: "porao_cenarios" }
      ]
    },

    fossa_trancada: {
      act: "ATO II",
      location: "Porta da Fossa (1994)",
      onEnter: { hp: -2, feedback: "A porta de ferro cede apenas o bastante para ferir seu ombro. (-2 Vida)" },
      text: `
        <p>A fechadura enferrujada resiste ao impacto e o metal retorcido rasga sua jaqueta. Mesmo assim, com um último tranco, você consegue abrir passagem para a escuridão lá embaixo.</p>
      `,
      choices: [
        { label: "Entrar na Fossa da Orquestra", next: "fossa_orquestra" }
      ]
    },

    fossa_orquestra: {
      act: "ATO II",
      location: "Fossa da Orquestra · Ruínas de 1994",
      onEnter: { setFlag: "visitou_fossa" },
      text: `
        <p>O ar aqui é frio e cheira a fuligem antiga. Estantes de partitura retorcidas pelo incêndio de 1994 cercam um altar improvisado de caixas acústicas modernas ligadas por cabos novos.</p>
        <p>Sobre uma caixa metálica estão o <strong>caderno de anotações de Valença</strong> e um dispositivo eletrônico artesanal com a letra de Lucas: <em>“Contra-fase 18Hz”</em>.</p>
      `,
      choices: [
        {
          label: "Decifrar o caderno 'Projeto Hali' e calibrar o oscilador de Lucas",
          check: { attr: "raz", dc: 12, bonusItem: "notas_edicoes", success: "fossa_orquestra_exame", fail: "fossa_orquestra_choque" }
        },
        {
          label: "Pegar apenas o Oscilador de Contra-Fase e sair rápido",
          next: "fossa_orquestra_rapido"
        }
      ]
    },

    fossa_orquestra_exame: {
      act: "ATO II",
      location: "Fossa da Orquestra · Ruínas de 1994",
      onEnter: {
        addClue: "pista_protocolo_hali",
        addItem: "filtro_acustico",
        setFlag: "verdade_1994",
        feedback: "Verdade de 1994 revelada! Item obtido: Oscilador de Contra-Fase"
      },
      text: `
        <p>Tudo se encaixa: em 1994, Valença era assistente de direção e sobreviveu ao incêndio levando consigo as gravações do surto. Agora ele usa o mesmo ponto acústico da fossa para amplificar ondas de 18Hz durante a leitura do Ato II.</p>
        <p>Você guarda o caderno e ativa a bateria do <strong>Oscilador de Contra-Fase</strong>.</p>
      `,
      choices: [
        { label: "Retornar ao Corredor da Coxia", next: "corredor_bastidores" },
        { label: "Descer ao Porão de Cenários", next: "porao_cenarios" }
      ]
    },

    fossa_orquestra_choque: {
      act: "ATO II",
      location: "Fossa da Orquestra · Ruínas de 1994",
      onEnter: {
        addClue: "pista_protocolo_hali",
        addItem: "filtro_acustico",
        sanity: -2,
        setFlag: "verdade_1994",
        feedback: "Um zumbido súbito testa seus nervos, mas você pega as provas. (-2 Sanidade)"
      },
      text: `
        <p>Ao tocar nos cabos, as caixas da fossa emitem um pulso grave que faz sua visão turvar com sombras de chamas antigas. Você arranca o caderno de Valença e recolhe o oscilador de Lucas antes de recuar.</p>
      `,
      choices: [
        { label: "Retornar ao Corredor da Coxia", next: "corredor_bastidores" },
        { label: "Descer ao Porão de Cenários", next: "porao_cenarios" }
      ]
    },

    fossa_orquestra_rapido: {
      act: "ATO II",
      location: "Fossa da Orquestra",
      onEnter: {
        addItem: "filtro_acustico",
        feedback: "Item obtido: Oscilador de Contra-Fase"
      },
      text: `
        <p>Você guarda o oscilador na mochila sem perder tempo lendo os papéis chamuscados e sobe de volta à coxia.</p>
      `,
      choices: [
        { label: "Retornar ao Corredor da Coxia", next: "corredor_bastidores" },
        { label: "Descer ao Porão de Cenários", next: "porao_cenarios" }
      ]
    },

    camarim_barulho: {
      act: "ATO II",
      location: "Porta do Camarim",
      onEnter: { hp: -2, feedback: "A madeira estala e corta sua mão no trinco. (-2 Vida)" },
      text: `
        <p>Você força o ombro contra a porta até a trava ceder com um estrondo seco. Um prego enferrujado rasga a palma da sua mão, e o barulho reverbera pelo galpão vazio.</p>
      `,
      choices: [
        { label: "Entrar no Camarim da Direção", next: "camarim_diretor" }
      ]
    },

    camarim_diretor: {
      act: "ATO II",
      location: "Camarim de Henrique Valença",
      onEnter: { setFlag: "visitou_camarim_diretor" },
      text: `
        <p>O camarim é iluminado apenas por lâmpadas ao redor de um espelho rachado. Sobre a mesa repousa uma edição encadernada em amarelo-pálido de <em>O Rei de Amarelo</em>, ao lado de uma <strong>máscara de porcelana branca</strong> quebrada ao meio e pastas de contrato.</p>
      `,
      choices: [
        {
          label: "Examinar as pastas e anotações marginais sem ler a peça",
          check: { attr: "raz", dc: 13, bonusItem: "notas_edicoes", success: "camarim_pistas", fail: "camarim_leitura_acidental" }
        },
        {
          label: "Resistir ao impulso e ler os trechos grifados em busca de pistas",
          check: { attr: "von", dc: 14, bonusItem: "notas_edicoes", success: "camarim_leitura_sucesso", fail: "camarim_leitura_falha" }
        },
        {
          label: "Pegar apenas a Máscara Pálida e sair rápido",
          next: "camarim_mascara"
        }
      ]
    },

    camarim_pistas: {
      act: "ATO II",
      location: "Camarim de Henrique Valença",
      onEnter: {
        addClue: ["pista_contrato", "pista_roteiro_anotado"],
        addItem: "mascara_palida",
        feedback: "Pistas obtidas! Você também recolheu a Máscara Pálida."
      },
      text: `
        <p>Com disciplina fria, você evita fixar os olhos nos versos centrais e foca nas anotações à lápis de Valença: há uma lista de convidados para a <em>“Estreia Privada — 22h00”</em> e anotações de trancamento das saídas.</p>
        <p>Você guarda as páginas soltas e a máscara quebrada antes de retornar ao corredor.</p>
      `,
      choices: [
        { label: "Voltar ao Corredor da Coxia", next: "corredor_bastidores" },
        { label: "Descer ao Porão de Cenários", next: "porao_cenarios" }
      ]
    },

    camarim_leitura_acidental: {
      act: "ATO II",
      location: "Camarim de Henrique Valença",
      onEnter: {
        addClue: "pista_roteiro_anotado",
        sanity: -2,
        feedback: "As palavras parecem queimar na memória. (-2 Sanidade)"
      },
      text: `
        <p>Seu olhar escorrega para duas linhas abertas no livro. Por um segundo, você esquece em que cidade está — vê apenas torres negras sob sóis gêmeos. Você fecha o volume com força e arranca as páginas de notas.</p>
      `,
      choices: [
        { label: "Voltar ao Corredor da Coxia", next: "corredor_bastidores" },
        { label: "Descer ao Porão de Cenários", next: "porao_cenarios" }
      ]
    },

    camarim_leitura_sucesso: {
      act: "ATO II",
      location: "Camarim de Henrique Valença",
      onEnter: {
        addClue: "pista_roteiro_anotado",
        addItem: "mascara_palida",
        sanity: -1,
        feedback: "Você decifra o plano de Valença! (-1 Sanidade)"
      },
      text: `
        <p>Você lê apenas o suficiente para entender a estrutura: Valença não quer encenar uma peça — ele quer usar o texto e o som para induzir um surto coletivo hoje à noite. Você recolhe as páginas e a máscara pálida.</p>
      `,
      choices: [
        { label: "Voltar ao Corredor da Coxia", next: "corredor_bastidores" },
        { label: "Descer ao Porão de Cenários", next: "porao_cenarios" }
      ]
    },

    camarim_leitura_falha: {
      act: "ATO II",
      location: "Camarim de Henrique Valença",
      onEnter: {
        addClue: "pista_roteiro_anotado",
        sanity: -4,
        feedback: "O Segundo Ato se crava na sua mente! (-4 Sanidade)"
      },
      text: `
        <blockquote>“Nenhuma máscara! Nenhuma máscara! — Não é possível que eu não esteja usando máscara?”</blockquote>
        <p>Quando você percebe, está sussurrando as falas em voz alta diante do espelho. Sua respiração falha. Você arranca a folha de anotações e foge do camarim.</p>
      `,
      choices: [
        { label: "Voltar ao Corredor da Coxia", next: "corredor_bastidores" },
        { label: "Descer ao Porão de Cenários", next: "porao_cenarios" }
      ]
    },

    camarim_mascara: {
      act: "ATO II",
      location: "Camarim de Henrique Valença",
      onEnter: { addItem: "mascara_palida", feedback: "Item obtido: Máscara Pálida Quebrada" },
      text: `
        <p>Você ignora o livro aberto, guarda apenas a máscara partida na mochila e fecha a porta atrás de si.</p>
      `,
      choices: [
        { label: "Voltar ao Corredor da Coxia", next: "corredor_bastidores" },
        { label: "Descer ao Porão de Cenários", next: "porao_cenarios" }
      ]
    },

    sala_arquivos: {
      act: "ATO II",
      location: "Sala de Vigilância e Manutenção",
      onEnter: {
        addItem: "pe_de_cabra",
        setFlag: "visitou_arquivos",
        feedback: "Item obtido: Pé de Cabra Curto"
      },
      text: `
        <p>Quatro monitores antigos piscam em preto e branco, mostrando ângulos vazios do teatro. Encostado no armário de ferramentas há um <strong>pé de cabra curto</strong>. No monitor central, o terminal de gravação aguarda senha ou comando.</p>
      `,
      choices: [
        {
          label: "Acessar os registros de CFTV da noite de quinta-feira",
          check: { attr: "raz", dc: 12, success: "arquivos_descoberta", fail: "arquivos_emboscada" }
        },
        {
          label: "Pegar o pé de cabra e descer logo para o Porão",
          next: "porao_cenarios"
        }
      ]
    },

    arquivos_descoberta: {
      act: "ATO II",
      location: "Sala de Vigilância",
      onEnter: { addClue: "pista_camara_oculta", feedback: "Pista obtida: Registro de CFTV" },
      text: `
        <p>A gravação das 23h40 mostra tudo: Henrique Valença e um homem alto de avental — o contrarregra — arrastam <strong>Lucas</strong> desacordado até o porão sob o palco.</p>
        <p>De repente, no monitor 3, você vê o contrarregra caminhando pelo corredor em direção à sua porta, segurando uma barra de ferro.</p>
      `,
      choices: [
        {
          label: "Escapar pela saída de serviço rumo ao Porão",
          check: { attr: "fis", dc: 12, bonusItem: "pe_de_cabra", success: "porao_cenarios", fail: "arquivos_ferido" }
        }
      ]
    },

    arquivos_emboscada: {
      act: "ATO II",
      location: "Sala de Vigilância",
      onEnter: { hp: -3, feedback: "Você demora no terminal e leva um golpe na fuga! (-3 Vida)" },
      text: `
        <p>O sistema trava com um bip agudo. Antes que você alcance a porta, o contrarregra investe do corredor! Você consegue bloquear parcialmente com o pé de cabra, mas leva um golpe pesado no ombro antes de escapar pela escada do porão.</p>
      `,
      choices: [
        { label: "Descer às pressas para o Porão", next: "porao_cenarios" }
      ]
    },

    arquivos_ferido: {
      act: "ATO II",
      location: "Escada de Serviço",
      onEnter: { hp: -3, feedback: "Um golpe de raspão atinge suas costas na escada! (-3 Vida)" },
      text: `
        <p>Você abre a porta de serviço tarde demais — a barra de ferro acerta seu ombro enquanto você rola pelos primeiros degraus até o porão.</p>
      `,
      choices: [
        { label: "Levantar-se no Porão de Cenários", next: "porao_cenarios" }
      ]
    },

    porao_cenarios: {
      act: "ATO II",
      location: "Porão de Cenários",
      text: `
        <p>O porão é um labirinto de painéis pintados como torres antigas, manequins sem rosto e latas de tinta amarela. No centro, sob uma lâmpada solitária, há uma cadeira virada e fones de ouvido arrebentados.</p>
        <p>Entre os bastidores de madeira, você vê a silhueta tensa do contrarregra segurando uma barra de ferro. Acima, um alçapão entreaberto deixa passar o brilho intenso dos refletores do palco principal.</p>
      `,
      choices: [
        {
          label: "Chamar o contrarregra pelo nome — Mateus — e revelar o que Elena contou sobre 1994",
          requireFlag: "elena_confia",
          check: { attr: "von", dc: 12, bonusItem: "gravador", success: "porao_mateus_redimido", fail: "porao_emboscada" }
        },
        {
          label: "Vasculhar os depósitos laterais em busca de Lucas",
          check: { attr: "per", dc: 13, bonusItem: "lanterna", success: "porao_lucas", fail: "porao_emboscada" }
        },
        {
          label: "Subir direto pelo alçapão para o Palco Principal",
          next: "palco_confronto"
        }
      ]
    },

    porao_mateus_redimido: {
      act: "ATO II",
      location: "Depósito do Porão",
      onEnter: {
        addClue: "pista_diario_lucas",
        setFlag: ["mateus_redimido", "lucas_salvo"],
        sanity: 1,
        feedback: "Mateus recua e ajuda você a soltar Lucas! (+1 Sanidade)"
      },
      text: `
        <p>O som do próprio nome e a menção à irmã perdida em 1994 fazem Mateus baixar a barra de ferro. Seus olhos se enchem de lágrimas de raiva contida.</p>
        <p><em>“Valença disse que o Segundo Ato ia devolvê-la...”</em>, ele murmura, apontando para o painel falso de Carcosa. Juntos, vocês soltam <strong>Lucas Andrade</strong>, que foge pela saída dos fundos. Mateus fica no porão para desligar os geradores auxiliares.</p>
      `,
      choices: [
        { label: "Subir pelo alçapão para enfrentar Valença no Palco", next: "palco_confronto" }
      ]
    },

    porao_lucas: {
      act: "ATO II",
      location: "Depósito do Porão",
      onEnter: {
        addClue: "pista_diario_lucas",
        setFlag: "lucas_salvo",
        sanity: 1,
        feedback: "Você resgatou Lucas! (+1 Sanidade)"
      },
      text: `
        <p>Atrás de um painel falso de Carcosa, você encontra <strong>Lucas Andrade</strong> amarrado e ferido, mas consciente. Você corta as cordas e o ajuda a sair pela porta dos fundos do porão.</p>
        <p><em>“Valença vai ligar o som principal às dez horas”</em>, ele ofega. <em>“Chamei a polícia lá fora, mas o sinal só volta na avenida. Não deixe ele terminar a leitura!”</em></p>
      `,
      choices: [
        { label: "Subir pelo alçapão para enfrentar Valença no Palco", next: "palco_confronto" }
      ]
    },

    porao_emboscada: {
      act: "ATO II",
      location: "Porão de Cenários",
      onEnter: { hp: -3, feedback: "O contrarregra ataca por trás dos manequins! (-3 Vida)" },
      text: `
        <p>Um vulto salta de trás dos cenários e acerta suas costelas com força. Você reage chutando uma lata de tinta no rosto dele e corre para a escada do alçapão.</p>
      `,
      choices: [
        { label: "Subir pelo alçapão para o Palco Principal", next: "palco_confronto" }
      ]
    },

    /* ======================================================================
       ATO III — A ESTREIA
       ====================================================================== */
    palco_confronto: {
      act: "ATO III",
      location: "Palco Principal · O Segundo Ato",
      text: `
        <p>Você emerge no centro do palco sob uma luz amarela cegante. As cortinas estão abertas para uma plateia onde <span class="glitch-word" data-glitch="vultos sem rosto">manequins vestidos de gala</span> ocupam as poltronas.</p>
        <p><strong>Henrique Valença</strong> está diante do pedestal com o roteiro aberto, cercado pelo contrarregra e dois figurantes mascarados. <em>“Chegou na hora exata da sua deixa”</em>, diz o diretor, sorrindo com serenidade doentia. <em>“O Segundo Ato vai começar.”</em></p>
      `,
      choices: [
        {
          label: "Ativar o contra-fase, expor o Projeto Hali de 1994 e mobilizar os sobreviventes contra Valença",
          requireFlag: ["lucas_salvo", "rafael_salvo", "verdade_1994"],
          requireClues: 5,
          check: { attr: "von", dc: 12, bonusItem: "filtro_acustico", success: "final_verdadeiro", fail: "confronto_desesperado" }
        },
        {
          label: "Expor as provas dos crimes e quebrar o transe antes que ele leia",
          requireClues: 3,
          check: { attr: "von", dc: 13, bonusItem: "mascara_palida", success: "final_bom", fail: "confronto_desesperado" }
        },
        {
          label: "Avançar contra Valença e tentar derrubar o pedestal e o som",
          check: { attr: "fis", dc: 14, bonusItem: "pe_de_cabra", success: "confronto_desesperado", fail: "confronto_ferido" }
        },
        {
          label: "Tomar o roteiro das mãos dele e assumir a fala de Cassilda",
          hallucination: true,
          next: "final_loucura"
        }
      ]
    },

    confronto_ferido: {
      act: "ATO III",
      location: "Palco Principal",
      onEnter: { hp: -5, feedback: "O contrarregra intercepta você com violência! (-5 Vida)" },
      text: `
        <p>Você tropeça nos cabos de iluminação. O contrarregra o joga contra o cenário de madeira, arrancando o ar dos seus pulmões enquanto Valença começa a ler as primeiras palavras do Segundo Ato.</p>
      `,
      choices: [
        { label: "Tentar uma última reação desesperada", next: "confronto_desesperado" }
      ]
    },

    confronto_desesperado: {
      act: "ATO III",
      location: "Palco Principal · Colapso",
      text: `
        <p>Um refletor estoura em faíscas douradas. O zumbido das caixas de som cresce até parecer o rugido de um mar distante. Valença lê com voz hipnótica enquanto o contrarregra fecha a saída da coxia.</p>
      `,
      choices: [
        {
          label: "Contar com o apoio de Clara nos bastidores para cortar o quadro de energia geral",
          requireFlag: "clara_aliada",
          tag: "Aliada: Clara",
          next: "final_bom"
        },
        {
          label: "Derrubar o contrarregra e cortar o quadro de energia geral",
          check: { attr: "fis", dc: 13, bonusItem: "lanterna", success: "final_bom", fail: "final_ruim" }
        },
        {
          label: "Resguardar a mente, rasgar o roteiro e enfrentar a voz de Valença",
          check: { attr: "von", dc: 13, bonusItem: "notas_edicoes", success: "final_bom", fail: "final_loucura" }
        }
      ]
    },

    /* ======================================================================
       OS 4 FINAIS
       ====================================================================== */
    final_verdadeiro: {
      act: "EPÍLOGO VERDADEIRO",
      location: "Rua das Oficinas · Amanhecer no Galpão 7",
      ending: {
        type: "secret",
        badge: "FINAL VERDADEIRO",
        title: "O Fim do Segundo Ato"
      },
      text: `
        <p>Você aciona o <strong>Oscilador de Contra-Fase</strong> e lê em voz alta os registros do <em>Projeto Hali</em> de 1994 diante de todo o elenco. O zumbido de 18Hz colapsa em silêncio absoluto — e, sem a pressão sonora, o transe se desfaz antes que Valença termine a primeira frase.</p>
        <p>Lá fora, as sirenes já cercam o quarteirão graças a <strong>Lucas</strong> e <strong>Rafael</strong>. Policiais e paramédicos invadem o saguão, enquanto <strong>Elena</strong> entrega às autoridades os arquivos originais do incêndio de 1994, encerrando um ciclo de trinta anos de impunidade.</p>
        <p>Henrique Valença é algemado sob os refletores apagados. Todos do elenco saem vivos sob a garoa fria da madrugada — e pela primeira vez desde 1994, o Teatro Cassilda descansa em paz.</p>
      `,
      choices: []
    },
    final_bom: {
      act: "EPÍLOGO",
      location: "Do Lado de Fora do Galpão 7",
      ending: {
        type: "good",
        badge: "FINAL BOM",
        title: "Cortinas Fechadas"
      },
      text: `
        <p>Com um golpe preciso no quadro de energia e as provas em mãos, a iluminação amarela morre de vez. Sem o suporte das subfrequências e da encenação, o transe que prendia o elenco se desfaz em confusão e choro.</p>
        <p>Minutos depois, sirenes cortam a garoa da Rua das Oficinas. Henrique Valença e seu cúmplice são detidos com os contratos clandestinos e os registros de CFTV que você reuniu.</p>
        <p>Você respira o ar frio da madrugada. O Galpão 7 foi lacrado — e o Segundo Ato não será encenado esta noite.</p>
      `,
      choices: []
    },

    final_ruim: {
      act: "EPÍLOGO",
      location: "Coxia do Galpão 7",
      ending: {
        type: "bad",
        badge: "FINAL RUIM",
        title: "Sangue na Coxia"
      },
      text: `
        <p>Seu corpo não responde mais rápido o bastante. Na penumbra atrás das cortinas pesadas, uma pancada brutal atinge sua nuca, seguida pelo peso frio da barra de ferro.</p>
        <p>Enquanto sua visão escurece sobre o assoalho sujo de tinta amarela, você ouve os passos do contrarregra se afastando e a voz calma de Henrique Valença dizendo à equipe: <em>“Limpem o palco. A estreia não pode atrasar.”</em></p>
      `,
      choices: []
    },

    final_loucura: {
      act: "ATO IV — ETERNO",
      location: "As Torres de Carcosa",
      ending: {
        type: "madness",
        badge: "FINAL PIOR AINDA",
        title: "O Último Ato de Carcosa"
      },
      text: `
        <p>Sua mente cede por completo. O cheiro de mofo desaparece, substituído pela brisa parada de um lago sob dois sóis pálidos que nunca se põem.</p>
        <p>As paredes do Galpão 7 se dissolvem em colunas negras de Carcosa. Você não sente medo — apenas uma reverência vazia ao perceber que não há saída porque você sempre fez parte do elenco.</p>
        <blockquote>“Ao longo da costa as ondas de nuvens quebram... e você finalmente tira sua máscara.”</blockquote>
      `,
      choices: []
    }
  }
};
