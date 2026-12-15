/* ==========================================================================
   DADOS DO SITE — Escola de Dança Márcia Dy
   --------------------------------------------------------------------------
   Por enquanto o conteúdo dinâmico (eventos e galeria) fica aqui.
   Quando o banco de dados for implementado, basta trocar as funções do
   objeto API em js/main.js por chamadas fetch() — o formato abaixo já é o
   mesmo que a API deverá devolver (JSON).

   EVENTOS
   - inicio / fim: data ISO com fuso de Brasília (-03:00). O site separa
     automaticamente "Próximos" e "Realizados" comparando com a data atual.
   - precisao: 'mes' quando só se sabe o mês (o selo mostra "Jul 2026").
   - capa: { imagem: 'caminho.jpg' }  OU  { tema, icone, rotulo }
       temas disponíveis: era-uma-vez | pijama | rosa | crianca | festival
       ícones: book | moon | ribbon | balloon | trophy | star | sparkle | music
   - cta (opcional): botão de WhatsApp com mensagem pronta.
   ========================================================================== */

window.MD_DATA = {
  escola: {
    nome: 'Escola de Dança Márcia Dy',
    slogan: 'Ensinar com paixão é a nossa missão!',
    whatsapp: '5554992193725',
    telefone: '(54) 99219-3725',
    instagram: '_escolamarciady',
    instagramUrl: 'https://www.instagram.com/_escolamarciady/',
    endereco: 'Rua Marechal Floriano, 823 — Centro, Vacaria/RS',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rua+Marechal+Floriano%2C+823%2C+Centro%2C+Vacaria+-+RS'
  },

  eventos: [
    {
      id: 'noite-do-pijama-2026',
      titulo: 'Noite do Pijama',
      subtitulo: 'VI Edição',
      categoria: 'Escola',
      inicio: '2026-12-19T20:00:00-03:00',
      fim: '2026-12-20T10:00:00-03:00',
      dataTexto: '19 de dezembro, a partir das 20h',
      local: 'Escola de Dança Márcia Dy — Centro, Vacaria/RS',
      resumo: 'Em comemoração ao encerramento do ano letivo: uma noite inteira de diversão, brincadeiras e amizade na escola.',
      descricao: [
        'A tradicional Noite do Pijama chega à sua sexta edição para celebrar o encerramento do ano letivo com muita alegria. É a chance de viver a escola de um jeito diferente: travesseiros, brincadeiras e aquela amizade que só a dança é capaz de criar.',
        'As vagas são limitadas. Garanta a participação pelo WhatsApp da escola.'
      ],
      destaques: ['Início: sábado, 19/12, a partir das 20h', 'Encerramento: domingo, 20/12, às 10h', 'Vagas limitadas'],
      capa: { tema: 'pijama', icone: 'moon', rotulo: 'Noite do Pijama' },
      cta: { texto: 'Garantir minha vaga', whatsapp: 'Olá! Gostaria de garantir uma vaga na Noite do Pijama (VI Edição) do dia 19/12.' }
    },
    {
      id: 'era-uma-vez-2026',
      titulo: 'Era Uma Vez',
      subtitulo: 'Além das Histórias',
      categoria: 'Espetáculo',
      inicio: '2026-11-28T19:30:00-03:00',
      fim: '2026-11-29T18:00:00-03:00',
      dataTexto: '28 e 29 de novembro de 2026',
      local: 'Vacaria/RS',
      resumo: 'Nosso espetáculo de fim de ano levou ao palco personagens que marcaram gerações. Sessão de estreia com ingressos esgotados!',
      descricao: [
        'E se as histórias ganhassem vida? Em “Era Uma Vez: Além das Histórias”, clássicos que embalaram a infância de tantas gerações saíram das páginas e encontraram a dança.',
        'Foram duas sessões cheias de emoção, figurinos encantadores e muito talento, em um convite para a plateia reencontrar a própria criança. A sessão de estreia teve ingressos esgotados. Obrigada a cada família que viveu essa magia com a gente!'
      ],
      sessoes: [
        { dia: 'Sábado, 28 de novembro', hora: '19h30', obs: 'Sessão de estreia · ingressos esgotados' },
        { dia: 'Domingo, 29 de novembro', hora: '16h', obs: 'Segunda sessão' }
      ],
      capa: { tema: 'era-uma-vez', icone: 'book', rotulo: 'Além das Histórias' }
    },
    {
      id: 'outubro-rosa-2026',
      titulo: 'Outubro Rosa',
      subtitulo: '',
      categoria: 'Campanha',
      inicio: '2026-10-01T08:00:00-03:00',
      fim: '2026-10-31T22:00:00-03:00',
      precisao: 'mes',
      dataTexto: 'Outubro de 2026',
      local: 'Escola de Dança Márcia Dy',
      resumo: 'Prevenir é um gesto de amor. Nossa escola vestiu rosa para apoiar a conscientização sobre o câncer de mama.',
      descricao: [
        'Durante o Outubro Rosa, a escola se uniu à campanha de conscientização sobre a prevenção e o diagnóstico precoce do câncer de mama.',
        'Cuidar de si também é um ato de amor. Converse com seu médico e faça seus exames.'
      ],
      capa: { tema: 'rosa', icone: 'ribbon', rotulo: 'Outubro Rosa' }
    },
    {
      id: 'semana-da-crianca-2026',
      titulo: 'Semana da Criança',
      subtitulo: '',
      categoria: 'Escola',
      inicio: '2026-10-05T08:00:00-03:00',
      fim: '2026-10-12T22:00:00-03:00',
      precisao: 'mes',
      dataTexto: 'Outubro de 2026',
      local: 'Escola de Dança Márcia Dy',
      resumo: 'Uma semana de aulas especiais, muitas cores e brincadeiras, com direito a meias divertidas na sala de dança.',
      descricao: [
        'Na Semana da Criança, as aulas ganharam ainda mais cor e alegria. Teve brincadeira, criatividade e muitas meias divertidas, porque dançar também é se divertir!'
      ],
      capa: { tema: 'crianca', icone: 'balloon', rotulo: 'Semana da Criança' }
    },
    {
      id: 'joinville-2026',
      titulo: 'Festival de Dança de Joinville',
      subtitulo: '2026',
      categoria: 'Festival',
      inicio: '2026-07-20T08:00:00-03:00',
      fim: '2026-08-01T22:00:00-03:00',
      precisao: 'mes',
      dataTexto: 'Julho de 2026',
      local: 'Joinville/SC',
      resumo: 'Pelo segundo ano seguido, nossas bailarinas viveram a emoção do maior festival de dança do mundo.',
      descricao: [
        'Voltar ao Festival de Dança de Joinville foi a realização de mais um sonho. Foram dias de muita troca, aprendizado e inspiração no maior festival de dança do mundo.',
        'Orgulho de cada aluna que representou a escola e de cada família que apoiou essa jornada.'
      ],
      capa: { imagem: 'assets/img/thumbs/grupo-palco-colorido.jpg' }
    },
    {
      id: 'joinville-2025',
      titulo: 'Festival de Dança de Joinville',
      subtitulo: '2025',
      categoria: 'Festival',
      inicio: '2025-07-20T08:00:00-03:00',
      fim: '2025-08-01T22:00:00-03:00',
      precisao: 'mes',
      dataTexto: 'Julho de 2025',
      local: 'Joinville/SC',
      resumo: 'Nossas bailarinas pisaram no palco de Joinville, vivendo uma experiência inesquecível de arte e superação.',
      descricao: [
        'Participar do Festival de Dança de Joinville é uma experiência transformadora. Nossas alunas viveram de perto a energia de um festival que reúne bailarinos do Brasil e do mundo.'
      ],
      capa: { imagem: 'assets/img/thumbs/jazz-palco.jpg' }
    }
  ],

  /* GALERIA — fotos ILUSTRATIVAS (Unsplash). Substituir pelas fotos reais da escola.
     categorias: Aulas | Espetáculos | Festivais | Bastidores */
  galeria: [
    { src: 'assets/img/ballet-corpo-de-baile.jpg', thumb: 'assets/img/thumbs/ballet-corpo-de-baile.jpg', titulo: 'Corpo de baile em cena', categoria: 'Espetáculos', w: 1400, h: 1003 },
    { src: 'assets/img/contemporaneo.jpg', thumb: 'assets/img/thumbs/contemporaneo.jpg', titulo: 'Expressão no contemporâneo', categoria: 'Aulas', w: 1400, h: 2100 },
    { src: 'assets/img/grupo-palco-lilas.jpg', thumb: 'assets/img/thumbs/grupo-palco-lilas.jpg', titulo: 'Luzes e sincronia', categoria: 'Festivais', w: 1400, h: 933 },
    { src: 'assets/img/bailarina-arte.jpg', thumb: 'assets/img/thumbs/bailarina-arte.jpg', titulo: 'A poesia do movimento', categoria: 'Espetáculos', w: 1400, h: 1869 },
    { src: 'assets/img/aula-estudio.jpg', thumb: 'assets/img/thumbs/aula-estudio.jpg', titulo: 'Aula em movimento', categoria: 'Aulas', w: 1400, h: 933 },
    { src: 'assets/img/jazz-palco.jpg', thumb: 'assets/img/thumbs/jazz-palco.jpg', titulo: 'A energia do jazz', categoria: 'Festivais', w: 1400, h: 933 },
    { src: 'assets/img/hero-bailarina.jpg', thumb: 'assets/img/thumbs/hero-bailarina.jpg', titulo: 'Sob as luzes do palco', categoria: 'Espetáculos', w: 1400, h: 2100 },
    { src: 'assets/img/cortina-teatro.jpg', thumb: 'assets/img/thumbs/cortina-teatro.jpg', titulo: 'Antes de a cortina abrir', categoria: 'Bastidores', w: 1600, h: 1067 },
    { src: 'assets/img/ginastica-ritmica.jpg', thumb: 'assets/img/thumbs/ginastica-ritmica.jpg', titulo: 'Flexibilidade e leveza', categoria: 'Aulas', w: 1400, h: 934 },
    { src: 'assets/img/grupo-palco-colorido.jpg', thumb: 'assets/img/thumbs/grupo-palco-colorido.jpg', titulo: 'Coreografia em grupo', categoria: 'Festivais', w: 1400, h: 1019 },
    { src: 'assets/img/bailarinos-aereo.jpg', thumb: 'assets/img/thumbs/bailarinos-aereo.jpg', titulo: 'Ensaio geral', categoria: 'Bastidores', w: 1400, h: 933 },
    { src: 'assets/img/contemporaneo-grupo.jpg', thumb: 'assets/img/thumbs/contemporaneo-grupo.jpg', titulo: 'Contemporâneo em cena', categoria: 'Espetáculos', w: 1400, h: 933 },
    { src: 'assets/img/silhueta-entardecer.jpg', thumb: 'assets/img/thumbs/silhueta-entardecer.jpg', titulo: 'Ensaio ao entardecer', categoria: 'Bastidores', w: 1400, h: 933 },
    { src: 'assets/img/bailarina-cidade.jpg', thumb: 'assets/img/thumbs/bailarina-cidade.jpg', titulo: 'A dança em todo lugar', categoria: 'Bastidores', w: 1400, h: 933 }
  ]
};
