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
  mirror: (k, L) => `Opa, o Sopro do Avesso virou a sua letra! Lembra: ${L[k].short}.`,
  faltou: () => 'Quase! Faltou um pedacinho da letra. Vamos de novo?',
  caminho: () => 'Tente ficar bem em cima do caminho brilhante.',
  direcao: () => 'Começa na estrelinha e segue as setinhas, tá?',
};
