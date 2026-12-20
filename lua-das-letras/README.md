# Lua das Letras

Jogo de treino de escrita para iPad com Apple Pencil, feito para uso em casa.
Ele treina **letra cursiva**, como no caderno: minúscula, com maiúscula cursiva no começo da frase e nos nomes. As palavras e frases são escritas com as letras emendadas, numa faixa só da pauta.
O foco são as trocas b/d, p/b e m/n e as letras espelhadas.

## Aventuras

- **Cap. 1, Bairro das Lanternas (letras):** traçado de b, d e p com guia, guia clarinha e sem guia, e ditado da letra que falta (b/d/p e m/n).
- **Cap. 2, Floresta dos Bambus (letras e palavras):** B e D maiúsculos para nomes; l, i e t para usar os andares da pauta; a, e e o; ditado b/d com dica do som; ditado m/n; palavras inteiras, inclusive nomes (Bia, Davi).
- **Cap. 3, Porto dos Barcos (palavras):** letras que descem pro porão (p, g, j); ditado p/b; s, z e a, que costumam virar; palavras inteiras.
- **Cap. 4, Ilha das Estrelas (frases):** A, O e E maiúsculos; frases ditadas palavra por palavra, começando com letra grande (o ponto final aparece sozinho).
- **Chefão no fim de cada capítulo de escrita:** depois das 6 lanternas, o Sopro do Avesso aparece e ela escreve 3 palavras pra vencer. O capítulo seguinte só abre depois disso. Pode tentar quantas vezes quiser, ganha dica a cada erro, vê como se faz a cada 2 erros, e cada palavra vencida fica guardada. Capítulo já começado nunca é trancado.
- **Mercado do Festival (frações):** pintar, escrever e comparar frações simples.
- **Álbum com 46 cartas** de criaturas da natureza e do folclore japonês. As raras saem quando ela refaz uma lanterna já acesa.
- **Área dos responsáveis:** segure o botão da lua por 2 segundos e responda a uma conta. Mostra minutos por dia, acertos por letra, espelhamentos, trocas b/d e m/n, palavras, frases, frações e os ajustes.
- **Aviso de pausa** depois de 10, 15 ou 20 minutos. Sem luzes piscando.

## Limites conhecidos

- O reconhecimento foi testado só com traços gerados no computador, não com a letra real de uma criança. Letra cursiva de verdade varia muito mais.
- Na palavra emendada, o jogo compara a escrita com a palavra certa e com as "vizinhas" que surgem de uma troca (b/d, p/b, p/q, m/n) ou de uma letra esquecida. Ele diz qual letra trocou quando a vizinha fica bem mais parecida; nos outros casos só consegue dizer qual letra ficou mais diferente. Trocas entre u e n não são apontadas.
- Os modelos das letras cursivas foram desenhados à mão para o jogo, a partir de uma fonte cursiva escolar (Playwrite BR). Podem ser diferentes do modelo da escola dela.
- A ordem dos traços e as dicas de som são as mais comuns; vale conferir com a psicopedagoga.
- Os textos das cartas não foram conferidos em fonte primária.

## Como funciona

HTML, CSS e JavaScript puros, sem build. Para rodar no computador, use `python3 -m http.server` dentro desta pasta.

- `js/cursive.js`: modelo das letras cursivas (minúsculas e maiúsculas) e montagem da palavra emendada.
- `js/letters.js`: dicas das letras, avaliação do traçado, conferência da letra sozinha e da palavra emendada.
- `js/recognizer.js`: reconhecedor das letras sozinhas e dos números.
- `js/pad.js`: área de escrita (pauta, guias e captura da caneta). Quando a Pencil é detectada, ignora o toque da mão.
- `js/content.js`: história, estações e palavras do ditado.
- `js/art.js`: ilustrações originais em SVG.
- `js/services.js`: voz, salvamento e tempo de uso.
- `js/main.js`: telas e fluxo do jogo.

A ordem dos traços das letras segue o jeito mais comum de ensinar. Pode ser ajustada em `js/cursive.js` para bater com o que a psicopedagoga ensina.
