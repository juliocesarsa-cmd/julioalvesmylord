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
  mirror: (k, L) => `Opa, o Sopro do Avesso virou a sua letra! ${L[k]?.short ? `Lembra: ${L[k].short}.` : 'A letra olha pra frente, pro lado que a gente escreve.'}`,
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
  'O Sopro do Avesso fugiu para a Floresta dos Bambus! Lá, as placas são escritas com letras pequenas, e os nomes começam com letra grande, igualzinho na escola.',
  'Ele trocou o b pelo d em todas as placas da floresta. A placa da bola agora diz dola, e a do dedo diz bedo!',
  '— {nome}, o b e o d parecem parentes, mas cada um tem seu jeito e seu som — disse a Faísca. — Vamos treinar os dois?',
];

export const BAMBUS = [
  {
    id: 'b-portal', name: 'Portal de Bambu', type: 'trace', letters: ['B', 'D'], card: 'esquilo',
    story: 'O Portal de Bambu só abre com as letras grandes, que começam os nomes: B de Bia e D de Davi. As barriguinhas ficam viradas pra frente.',
    done: 'O portal se abriu, e um esquilinho planou de um bambu pro outro!',
  },
  {
    id: 'b-riacho', name: 'Riacho Cantante', type: 'trace', letters: ['l', 'i', 't'], card: 'libelula',
    story: 'No Riacho Cantante, cada letra mora num andar da pauta. O l é alto e sobe até o céu, o i é baixinho e mora só na casa, e o t fica no meio do caminho.',
    done: 'O riacho voltou a cantar, e uma libélula vermelha pousou no seu dedo.',
  },
  {
    id: 'b-sons', name: 'Clareira dos Sons', type: 'dict', card: 'cigarra',
    story: 'Na Clareira dos Sons, escute bem a palavra. No b a boca fecha: bbb. No d a língua encosta atrás dos dentes: ddd. Escreva a letra que falta!',
    done: 'A clareira se encheu de música, e uma cigarra começou a cantar.',
    words: [{ w: 'bola', i: 0 }, { w: 'dedo', i: 0 }, { w: 'bota', i: 0 }, { w: 'doce', i: 0 }, { w: 'cabo', i: 2 }, { w: 'nada', i: 2 }],
  },
  {
    id: 'b-ponte', name: 'Ponte de Cipó', type: 'trace', letters: ['a', 'e', 'o'], card: 'arganaz',
    story: 'Para atravessar a Ponte de Cipó, treine as vogais redondinhas: a, e, o. Todas cabem certinho dentro da casa.',
    done: 'Você atravessou a ponte! Um bichinho dorminhoco acordou pra te dar oi.',
  },
  {
    id: 'b-eco', name: 'Caverna do Eco', type: 'dict', card: 'martim',
    story: 'Na Caverna do Eco, o m e o n se misturaram. No m a boca fecha: mmm. No n a língua sobe: nnn.',
    done: 'O eco agora repete tudo certinho, e um martim-pescador saiu voando.',
    words: [{ w: 'mão', i: 0 }, { w: 'não', i: 0 }, { w: 'mata', i: 0 }, { w: 'nata', i: 0 }, { w: 'cama', i: 2 }, { w: 'cana', i: 2 }],
  },
  {
    id: 'b-templo', name: 'Templo da Lua', type: 'word', card: 'bambu',
    story: 'No Templo da Lua, as placas estão em branco. Escute a palavra e escreva ela inteira, uma letra em cada quadradinho. Nome de gente começa com letra grande!',
    done: 'As placas brilharam com as suas letras! O Espírito do Bambu fez uma reverência.',
    words: ['bola', 'dado', 'mala', 'dedo', 'Bia', 'Davi'],
  },
];
export const BAMBUS_ENDING = 'Capítulo 2 completo! O Sopro do Avesso fugiu de novo... dessa vez para o Porto dos Barcos. Mas essa é outra história!';

// ---------- Capítulo 3: Porto dos Barcos (palavras inteiras) ----------
export const PORTO_INTRO = [
  'O Sopro do Avesso chegou ao Porto dos Barcos e soprou as letras dos barcos pra dentro do mar!',
  'Agora os barcos não sabem mais os próprios nomes, e o farol pisca sem parar, todo confuso.',
  '— {nome}, cada palavra que você escrever volta pro seu barco — disse a Faísca. — Escute com calma e escreva letra por letra!',
];
export const PORTO = [
  {
    id: 'p-cais', name: 'Cais do Porão', type: 'trace', letters: ['p', 'g', 'j'], card: 'polvo',
    story: 'No Cais do Porão, as letras descem lá embaixo, até o porão da pauta: p, g e j. O p tem a barriguinha em cima, virada pra frente.',
    done: 'As cordas do cais se desenrolaram, e um polvo deu um abraço de oito braços!',
  },
  {
    id: 'p-barcos', name: 'Barcos Trocados', type: 'dict', card: 'baiacu',
    story: 'O Sopro trocou o p pelo b nos barcos. No p a boca solta um ventinho: ppp. No b a voz vibra: bbb. Escreva a letra que falta!',
    done: 'Os barcos voltaram a ter nome, e um baiacu ficou redondinho de alegria.',
    words: [{ w: 'pote', i: 0 }, { w: 'bote', i: 0 }, { w: 'bala', i: 0 }, { w: 'pipoca', i: 0 }, { w: 'sapo', i: 2 }, { w: 'lobo', i: 2 }],
  },
  {
    id: 'p-farol', name: 'Farol Piscante', type: 'word', card: 'caranguejo',
    story: 'O farol esqueceu as palavras. Escute e escreva cada uma inteirinha, uma letra em cada quadradinho.',
    done: 'O farol parou de piscar à toa e iluminou o mar. Um caranguejo pernalonga acenou com as garras!',
    words: ['pato', 'bolo', 'pipa', 'barco', 'pedra', 'Pedro'],
  },
  {
    id: 'p-peixes', name: 'Feira dos Peixes', type: 'dict', card: 'aguaviva',
    story: 'Na Feira dos Peixes, o m e o n se esconderam no meio das palavras. Boca fechada: mmm. Língua em cima: nnn.',
    done: 'A feira voltou a funcionar, e uma água-viva dançou na água.',
    words: [{ w: 'menino', i: 0 }, { w: 'banana', i: 2 }, { w: 'limão', i: 2 }, { w: 'cinema', i: 4 }, { w: 'pena', i: 2 }, { w: 'tomate', i: 2 }],
  },
  {
    id: 'p-ondas', name: 'Ondas Viradas', type: 'trace', letters: ['s', 'z', 'a'], card: 'lula',
    story: 'As ondas adoram virar as letras s, z e a. Todas olham pra frente, pro lado que a gente escreve.',
    done: 'As ondas se acalmaram, e as lulas-vagalume acenderam o mar de azul.',
  },
  {
    id: 'p-festa', name: 'Festa dos Barcos', type: 'word', card: 'lontra',
    story: 'É a Festa dos Barcos! Escreva os nomes que estão faltando. Lembre: nome de gente começa com letra grande.',
    done: 'Todos os barcos acenderam suas lanternas, e uma lontra boiou de barriguinha pra cima, feliz.',
    words: ['sapo', 'mesa', 'zebra', 'janela', 'Nina', 'Jade'],
  },
];
export const PORTO_ENDING = 'Capítulo 3 completo! Do alto do farol dá pra ver uma ilha brilhando no meio do mar. É pra lá que o Sopro do Avesso fugiu!';

// ---------- Capítulo 4: Ilha das Estrelas (frases) ----------
export const ILHA_INTRO = [
  'Na Ilha das Estrelas, o Sopro do Avesso está escondido no santuário, soprando as frases do céu pra longe.',
  'Cada estrela do céu guarda uma frase. Sem as frases, as estrelas vão se apagando...',
  '— {nome}, frase começa com letra grande e termina com ponto — lembrou a Faísca. — Vamos devolver as frases pro céu?',
];
export const ILHA = [
  {
    id: 'i-praia', name: 'Praia das Conchas', type: 'trace', letters: ['A', 'O', 'E'], card: 'gaivota',
    story: 'Na Praia das Conchas, treine as letras grandes que começam muitas frases: A, O e E.',
    done: 'As conchas brilharam, e uma gaivota pousou no seu ombro.',
  },
  {
    id: 'i-conchas', name: 'Concha Falante', type: 'sentence', card: 'ermitao',
    story: 'A concha sussurra frases curtinhas. Escute e escreva palavra por palavra. A primeira palavra começa com letra grande, e o ponto final aparece sozinho!',
    done: 'A concha ficou contente, e um caranguejo-ermitão saiu pra conhecer você.',
    sentences: ['O pato nada.', 'A bola caiu.', 'Davi pula.', 'Bia come bolo.'],
  },
  {
    id: 'i-coqueiros', name: 'Coqueiros Trocados', type: 'dict', card: 'estrela',
    story: 'O Sopro misturou b, d, p, m e n nos coqueiros. Escute bem cada palavra!',
    done: 'Os coqueiros balançaram, e uma estrela-do-mar acenou da areia.',
    words: [{ w: 'cabide', i: 2 }, { w: 'tomada', i: 4 }, { w: 'pomba', i: 0 }, { w: 'bambu', i: 2 }, { w: 'banana', i: 4 }, { w: 'dente', i: 0 }],
  },
  {
    id: 'i-ponte', name: 'Ponte das Frases', type: 'sentence', card: 'guardachuva',
    story: 'Cada tábua da Ponte das Frases é uma palavra. Escreva as frases pra atravessar!',
    done: 'A ponte ficou firme! Um guarda-chuva antigo saiu pulando de alegria.',
    sentences: ['O sapo pula.', 'Nina ama doce.', 'Davi bebe suco.', 'Pedro tem um barco.'],
  },
  {
    id: 'i-santuario', name: 'Santuário da Ilha', type: 'word', card: 'tecela',
    story: 'No Santuário da Ilha, as palavras são mais compridas. Escute com calma e escreva sílaba por sílaba.',
    done: 'As palavras subiram pro céu e viraram uma ponte de estrelas.',
    words: ['boneca', 'pipoca', 'sapato', 'madeira', 'abacate', 'Gigi'],
  },
  {
    id: 'i-estrela', name: 'Estrela Mais Alta', type: 'sentence', card: 'golfinho',
    story: 'O Sopro do Avesso está na Estrela Mais Alta. Escreva as últimas frases e devolva o brilho ao céu!',
    done: 'O céu inteiro se acendeu, e um golfinho saltou bem alto no mar.',
    sentences: ['A lua brilha.', 'Gigi ama o mar.', 'O Sopro fugiu.', 'Todo dia tem lua.'],
  },
];
export const ILHA_ENDING = 'O Sopro do Avesso apareceu, envergonhado: — Eu só queria brincar com as letras... Agora o céu brilha de novo, e ele virou seu amigo. Fim da grande aventura! Mas as cartas raras continuam escondidas pelos mapas...';

// ---------- Chefões: um no fim de cada capítulo de escrita ----------
// Ela pode tentar quantas vezes quiser; cada palavra vencida fica guardada.
export const BOSSES = {
  lanternas: {
    name: 'Chefão: Sopro do Avesso',
    story: 'O Sopro do Avesso apareceu no fim do bairro! Ele só vai embora se você escrever as palavras dele, uma letra em cada quadradinho. Pode tentar quantas vezes quiser.',
    words: ['bola', 'dado', 'pipa'],
    done: 'O Sopro do Avesso perdeu a força e fugiu pra Floresta dos Bambus! O caminho pro próximo capítulo está aberto.',
  },
  bambus: {
    name: 'Chefão: Sopro do Avesso',
    story: 'O Sopro do Avesso se escondeu atrás dos bambus. Escreva as palavras pra ele perder a força. Lembre: nome começa com letra grande!',
    words: ['bode', 'mala', 'Davi'],
    done: 'O Sopro do Avesso saiu voando pro mar! O Porto dos Barcos está esperando por você.',
  },
  porto: {
    name: 'Chefão: Sopro do Avesso',
    story: 'O Sopro do Avesso subiu no farol e está soprando as palavras pra longe. Escreva cada uma bem direitinho!',
    words: ['barco', 'pedra', 'janela'],
    done: 'O Sopro do Avesso fugiu pra Ilha das Estrelas! Agora você pode ir atrás dele.',
  },
  ilha: {
    name: 'Chefão final: Sopro do Avesso',
    story: 'É a batalha final! O Sopro do Avesso está no topo do céu. Escreva as palavras mágicas pra devolver todo o brilho às estrelas.',
    words: ['cometa', 'planeta', 'Gigi'],
    done: 'Você venceu o chefão final! O Sopro do Avesso pediu desculpas, e agora vocês são amigos.',
  },
};

export const WORLDS = [
  { id: 'lanternas', name: 'Bairro das Lanternas', subject: 'Escrita · letras', scene: 'lanternas', stations: STATIONS, intro: INTRO, ending: ENDING },
  { id: 'bambus', name: 'Floresta dos Bambus', subject: 'Escrita · letras e palavras', scene: 'bambus', stations: BAMBUS, intro: BAMBUS_INTRO, ending: BAMBUS_ENDING, needs: 'lanternas' },
  { id: 'porto', name: 'Porto dos Barcos', subject: 'Escrita · palavras', scene: 'porto', stations: PORTO, intro: PORTO_INTRO, ending: PORTO_ENDING, needs: 'bambus' },
  { id: 'ilha', name: 'Ilha das Estrelas', subject: 'Escrita · frases', scene: 'ilha', stations: ILHA, intro: ILHA_INTRO, ending: ILHA_ENDING, needs: 'porto' },
  { id: 'mercado', name: 'Mercado do Festival', subject: 'Frações', scene: 'mercado', stations: MERCADO, intro: MERCADO_INTRO, ending: MERCADO_ENDING },
];
