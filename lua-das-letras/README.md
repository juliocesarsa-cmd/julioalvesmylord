# Lua das Letras (mock-up)

Jogo de treino de escrita para iPad com Apple Pencil, feito para uso em casa.
Ele treina letra de forma minúscula, com foco nas trocas b/d/p e m/n.

## O que tem nesta versão

- **Mapa do Bairro das Lanternas** com 6 lanternas (Capítulo 1 da história).
- **Lanternas 1 a 3 (b, d, p):** traçado com guia, depois com guia clarinha e depois sem guia, numa pauta colorida (céu, casa e porão).
- **Lanterna 4:** ditado com b/d/p. A criança ouve a palavra e escreve a letra que falta.
- **Lanterna 5:** ditado com m/n, usando pares como mão/não, mata/nata e cama/cana.
- **Lanterna 6:** ditado com todas as letras.
- **Álbum com 10 cartas** de criaturas inspiradas no folclore japonês. As 4 raras saem quando ela refaz uma lanterna já acesa.
- **Área dos responsáveis:** segure o botão da lua por 2 segundos e responda a uma conta. Lá aparecem minutos por dia, acertos por letra, espelhamentos, trocas m/n, a primeira escrita e a mais recente de cada letra, e os ajustes (apelido, tempo do aviso de pausa e voz).
- **Aviso de pausa** depois de 10, 15 ou 20 minutos.
- Sem luzes piscando. As animações respeitam a opção "reduzir movimento" do iPad.

## Como funciona

HTML, CSS e JavaScript puros, sem build. Para rodar no computador, use `python3 -m http.server` dentro desta pasta.

- `js/letters.js`: forma das letras, avaliação do traçado e o classificador que lê b/d/p/q e m/n.
- `js/pad.js`: área de escrita (pauta, guias e captura da caneta). Quando a Pencil é detectada, ignora o toque da mão.
- `js/content.js`: história, estações e palavras do ditado.
- `js/art.js`: ilustrações originais em SVG.
- `js/services.js`: voz, salvamento e tempo de uso.
- `js/main.js`: telas e fluxo do jogo.

A ordem dos traços das letras segue o jeito mais comum de ensinar. Pode ser ajustada em `js/letters.js` para bater com o que a psicopedagoga ensina.
