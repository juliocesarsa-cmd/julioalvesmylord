// Conteúdo do Capítulo 1: estações do mapa, história e palavras do ditado.
// {nome} é trocado pelo apelido escolhido (Gigi ou Makoto).

export const INTRO = [
  'Era a noite do Festival das Lanternas no Bairro das Lanternas.',
  'De repente, um vento travesso chamado Sopro do Avesso passou pelas ruas e virou as letras da cidade do avesso! A bola virou dola, e ninguém mais entendia as placas.',
  'As lanternas se apagaram, e as criaturas mágicas do bairro ficaram presas dentro delas.',
  'Foi aí que uma raposinha com a cauda brilhante apareceu: — Eu sou a Faísca! {nome}, você é a nova Guardiã da Lua Crescente. Só a sua mão consegue desenhar as letras do jeito certo e acender as lanternas de novo!',
];

export const STATIONS = [
  {
    id: 'templo', name: 'Portal do Templo', type: 'trace', letter: 'b', card: 'raposa',
    story: 'No Portal do Templo, o Sopro do Avesso virou todos os b. Vamos treinar o b, {nome}!',
    done: 'O portal brilhou! Uma raposa branca saiu da lanterna e fez uma reverência pra você.',
  },
  {
    id: 'ponte', name: 'Ponte das Carpas', type: 'trace', letter: 'd', card: 'carpa',
    story: 'Na Ponte das Carpas, o Sopro do Avesso bagunçou o d. As carpas não acham o caminho do lago!',
    done: 'A ponte se acendeu, e uma carpa dourada pulou feliz na água.',
  },
  {
    id: 'jardim', name: 'Jardim das Cerejeiras', type: 'trace', letter: 'p', card: 'kodama',
    story: 'No Jardim das Cerejeiras, o p subiu quando devia descer. O pauzinho do p mora no porão, lembra?',
    done: 'As pétalas voltaram a cair devagarinho, e um espírito da floresta sorriu atrás de uma árvore.',
  },
  {
    id: 'lago', name: 'Espelho do Lago', type: 'dict', card: 'tartaruga',
    focus: ['b', 'd', 'p'],
    story: 'O Espelho do Lago mostra tudo ao contrário. Escute a palavra e escreva a letra que está faltando. Cuidado com o espelho!',
    done: 'O lago ficou calmo. Uma tartaruga com uma flor de cerejeira no casco veio dizer obrigada.',
    words: [
      { w: 'bola', i: 0 }, { w: 'dente', i: 0 }, { w: 'pato', i: 0 },
      { w: 'cabelo', i: 2 }, { w: 'sapo', i: 2 }, { w: 'moeda', i: 3 },
    ],
  },
  {
    id: 'sino', name: 'Torre do Sino', type: 'dict', card: 'coruja',
    focus: ['m', 'n'],
    story: 'Na Torre do Sino, os sons se misturaram. Escute com atenção: é m, de boca fechada, ou n, com a língua lá em cima?',
    done: 'O sino tocou bem baixinho, e a Coruja das Lanternas abriu os olhões.',
    words: [
      { w: 'mão', i: 0 }, { w: 'não', i: 0 }, { w: 'mata', i: 0 },
      { w: 'nata', i: 0 }, { w: 'cama', i: 2 }, { w: 'cana', i: 2 },
    ],
  },
  {
    id: 'festival', name: 'Festival das Lanternas', type: 'dict', card: 'gato',
    focus: ['b', 'd', 'p', 'm', 'n'],
    story: 'Chegou a hora do Festival! Use tudo o que você treinou para acender a última lanterna.',
    done: 'Todas as lanternas se acenderam! O Sopro do Avesso fugiu pra longe, e o Gato da Sorte acenou pra você.',
    words: [
      { w: 'bolo', i: 0 }, { w: 'dia', i: 0 }, { w: 'pena', i: 0 },
      { w: 'nove', i: 0 }, { w: 'mapa', i: 0 }, { w: 'doce', i: 0 },
    ],
  },
];

export const ENDING = 'Capítulo 1 completo! Mas a Faísca viu o Sopro do Avesso voando para a Floresta dos Bambus... O Capítulo 2 vem aí!';

export const PRAISE = ['Isso!', 'Muito bem!', 'Que traço lindo!', 'Arrasou!', 'Brilhou!', 'Perfeito!'];

export const TIPS = {
  mirror: (k, L) => `Opa, o Sopro do Avesso virou a sua letra! ${L[k]?.short ? `Lembra: ${L[k].short}.` : 'A barriguinha fica virada pra frente, pro lado que a gente escreve.'}`,
  faltou: () => 'Quase! Faltou um pedacinho da letra. Vamos de novo?',
  caminho: () => 'Tente ficar bem em cima do caminho brilhante.',
  direcao: () => 'Começa na estrelinha e segue as setinhas, tá?',
};

// ---------- Mundo das frações ----------
export const MERCADO_INTRO = [
  'Depois que as lanternas acenderam, o Festival abriu o Mercado! Mas o Sopro do Avesso passou por aqui também e bagunçou as contas das barracas.',
  'Os vendedores não sabem mais dividir os bolos, os doces e as fitas em partes iguais. — {nome}, você sabe o que é uma fração? — perguntou a Faísca.',
  'Uma fração mostra pedaços iguais de um inteiro. O número de baixo diz em quantos pedaços o inteiro foi dividido. O número de cima diz quantos pedaços a gente pegou.',
];

// Tipos de fase: paint (pintar), write (escrever a fração), compare (qual é maior), story (problema e escrever).
export const MERCADO = [
  {
    id: 'm-bolos', name: 'Barraca dos Bolos', type: 'paint', shape: 'pizza', card: 'mochi',
    story: 'Na Barraca dos Bolos, cada cliente pede um pedaço diferente. Pinte a parte do bolo que cada um pediu!',
    done: 'Os bolos foram divididos direitinho! Um bolinho da sorte pulou do balcão pra te agradecer.',
    items: [[1, 2], [1, 4], [3, 4], [1, 3], [2, 3], [5, 8]],
  },
  {
    id: 'm-doces', name: 'Barraca de Doces', type: 'write', shape: 'pizza', card: 'peixedoce',
    story: 'Na Barraca de Doces, as plaquinhas perderam os números. Olhe a parte pintada e escreva a fração: em cima os pedaços pintados, embaixo o total de pedaços.',
    done: 'As plaquinhas estão certinhas de novo. O Peixinho de Doce nadou pelo ar de tanta alegria!',
    items: [[1, 2], [2, 4], [1, 3], [3, 5], [4, 6], [3, 8]],
  },
  {
    id: 'm-fitas', name: 'Lojinha de Fitas', type: 'paint', shape: 'bar', card: 'kappa',
    story: 'Na Lojinha de Fitas, as fitas são divididas em partes iguais. Pinte o pedaço de fita que cada cliente quer.',
    done: 'Que fitas lindas! O Duende do Riacho amarrou uma no pratinho da cabeça.',
    items: [[2, 5], [1, 6], [4, 5], [5, 6], [3, 8], [7, 10]],
  },
  {
    id: 'm-balanca', name: 'Balança do Mercado', type: 'compare', card: 'shisa',
    story: 'Na Balança do Mercado, toque na fração que é MAIOR. Olhe bem os desenhos antes de escolher!',
    done: 'A balança ficou equilibrada. O Leãozinho Guardião voltou pro telhado, todo orgulhoso.',
    items: [[[1, 4], [3, 4]], [[2, 5], [4, 5]], [[5, 6], [2, 6]], [[1, 2], [1, 4]], [[1, 3], [1, 2]], [[1, 8], [1, 3]]],
  },
  {
    id: 'm-historias', name: 'Contador de Histórias', type: 'story', card: 'baku',
    story: 'O Contador de Histórias tem probleminhas para você. Escute, pense e escreva a fração.',
    done: 'O Contador adorou suas respostas! O Comedor de Pesadelos fez uma soneca tranquila.',
    items: [
      { t: 'A Faísca dividiu uma pizza em 4 pedaços iguais e comeu 1. Que fração da pizza ela comeu?', f: [1, 4], shape: 'pizza' },
      { t: 'Um bolo foi cortado em 6 pedaços iguais. Foram vendidos 5. Que fração do bolo foi vendida?', f: [5, 6], shape: 'pizza' },
      { t: 'Uma fita tem 5 partes iguais. 2 partes são cor-de-rosa. Que fração da fita é cor-de-rosa?', f: [2, 5], shape: 'bar' },
      { t: 'Uma barra de chocolate tem 8 quadradinhos. Você comeu 3. Que fração você comeu?', f: [3, 8], shape: 'bar' },
      { t: 'Uma torta foi dividida em 3 partes iguais. Sobraram 2. Que fração da torta sobrou?', f: [2, 3], shape: 'pizza' },
      { t: 'Um tapete tem 7 listras iguais. 4 são azuis. Que fração do tapete é azul?', f: [4, 7], shape: 'bar' },
    ],
  },
  {
    id: 'm-feira', name: 'Grande Feira', type: 'mix', card: 'daruma',
    story: 'A Grande Feira vai começar! Use tudo o que você aprendeu para ajudar todas as barracas ao mesmo tempo.',
    done: 'O Mercado está funcionando de novo! O Boneco da Persistência pintou o segundo olho: o pedido dele se realizou.',
    items: [
      { type: 'paint', shape: 'pizza', f: [3, 6] }, { type: 'write', shape: 'bar', f: [2, 7] },
      { type: 'compare', pair: [[3, 8], [6, 8]] }, { type: 'paint', shape: 'bar', f: [4, 9] },
      { type: 'write', shape: 'pizza', f: [5, 8] }, { type: 'compare', pair: [[1, 5], [1, 2]] },
    ],
  },
];
export const MERCADO_ENDING = 'O Mercado do Festival está salvo! Você virou especialista em frações. Treine de novo para achar as cartas raras!';

// Nome da fração em português: 3/4 = "três quartos".
const NUM = ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez'];
const DEN = { 2: ['meio', 'meios'], 3: ['terço', 'terços'], 4: ['quarto', 'quartos'], 5: ['quinto', 'quintos'], 6: ['sexto', 'sextos'], 7: ['sétimo', 'sétimos'], 8: ['oitavo', 'oitavos'], 9: ['nono', 'nonos'], 10: ['décimo', 'décimos'] };
export const fracName = ([n, d]) => `${NUM[n]} ${DEN[d][n === 1 ? 0 : 1]}`;



// ---------- Capítulo 2: Floresta dos Bambus (letra bastão maiúscula) ----------
export const BAMBUS_INTRO = [
  'O Sopro do Avesso fugiu para a Floresta dos Bambus! Lá, todas as placas são escritas em letra bastão, com letras grandes.',
  'Ele trocou o B pelo D em todas as placas da floresta. A placa da BOLA agora diz DOLA, e a do DEDO diz BEDO!',
  '— {nome}, o B e o D parecem parentes, mas cada um tem seu jeito e seu som — disse a Faísca. — Vamos treinar os dois?',
];

export const BAMBUS = [
  {
    id: 'b-portal', name: 'Portal de Bambu', type: 'trace', letters: ['B'], card: 'esquilo',
    story: 'O Portal de Bambu precisa de um B bem forte. O B tem duas barriguinhas, viradas pra frente.',
    done: 'O portal se abriu, e um esquilinho planou de um bambu pro outro!',
  },
  {
    id: 'b-riacho', name: 'Riacho Cantante', type: 'trace', letters: ['D'], card: 'libelula',
    story: 'No Riacho Cantante, a placa do D sumiu. O D tem uma barrigona só, virada pra frente.',
    done: 'O riacho voltou a cantar, e uma libélula vermelha pousou no seu dedo.',
  },
  {
    id: 'b-sons', name: 'Clareira dos Sons', type: 'dict', card: 'cigarra',
    story: 'Na Clareira dos Sons, escute bem a palavra. No B a boca fecha: bbb. No D a língua encosta atrás dos dentes: ddd. Escreva a letra que falta!',
    done: 'A clareira se encheu de música, e uma cigarra começou a cantar.',
    words: [{ w: 'BOLA', i: 0 }, { w: 'DEDO', i: 0 }, { w: 'BOTA', i: 0 }, { w: 'DOCE', i: 0 }, { w: 'CABO', i: 2 }, { w: 'NADA', i: 2 }],
  },
  {
    id: 'b-ponte', name: 'Ponte de Cipó', type: 'trace', letters: ['P', 'R'], card: 'arganaz',
    story: 'Para atravessar a Ponte de Cipó, treine o P e o R. Os dois têm a barriguinha só em cima, virada pra frente.',
    done: 'Você atravessou a ponte! Um bichinho dorminhoco acordou pra te dar oi.',
  },
  {
    id: 'b-eco', name: 'Caverna do Eco', type: 'dict', card: 'martim',
    story: 'Na Caverna do Eco, o M e o N se misturaram. No M a boca fecha: mmm. No N a língua sobe: nnn.',
    done: 'O eco agora repete tudo certinho, e um martim-pescador saiu voando.',
    words: [{ w: 'MÃO', i: 0 }, { w: 'NÃO', i: 0 }, { w: 'MATA', i: 0 }, { w: 'NATA', i: 0 }, { w: 'CAMA', i: 2 }, { w: 'CANA', i: 2 }],
  },
  {
    id: 'b-templo', name: 'Templo da Lua', type: 'word', card: 'bambu',
    story: 'No Templo da Lua, as placas estão em branco. Escute a palavra e escreva ela inteira, uma letra em cada quadradinho!',
    done: 'As placas brilharam com as suas letras! O Espírito do Bambu fez uma reverência.',
    words: ['BOLA', 'DADO', 'NADA', 'MALA', 'DEDO', 'BODE'],
  },
];
export const BAMBUS_ENDING = 'Capítulo 2 completo! O Sopro do Avesso fugiu de novo... dessa vez para o Porto das Lanternas. Mas essa é outra história!';

export const WORLDS = [
  { id: 'lanternas', name: 'Bairro das Lanternas', subject: 'Escrita', scene: 'lanternas', stations: STATIONS, intro: INTRO, ending: ENDING },
  { id: 'bambus', name: 'Floresta dos Bambus', subject: 'Escrita · letra bastão', scene: 'bambus', rows: 2, stations: BAMBUS, intro: BAMBUS_INTRO, ending: BAMBUS_ENDING, needs: 'lanternas' },
  { id: 'mercado', name: 'Mercado do Festival', subject: 'Frações', scene: 'mercado', stations: MERCADO, intro: MERCADO_INTRO, ending: MERCADO_ENDING },
];
