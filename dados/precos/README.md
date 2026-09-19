# Catálogo de preços — Manaus

Levantamento de preços de supermercado feito a partir de fotos de etiquetas e
cartazes tiradas na loja.

## Arquivos

| Arquivo | Para quê |
|---|---|
| `catalogo.csv` | Fonte de verdade versionada. É o arquivo que o git compara entre coletas. |
| `precos-manaus-2026-09-18.xlsx` | Mesma tabela formatada, com as abas `Comparação` e `Leia-me`. Para abrir e filtrar. |

O CSV e o XLSX carregam os mesmos dados. Se editar um, regenere o outro.

## Coletas

| Data | Lojas | Itens |
|---|---|---|
| 18/09/2026 | Carrefour (Hipermercado Flores / Nilton Lins), DB Atacarejo (loja 37 – Torquato), Baratão da Carne | 99 |

## Colunas

- **Preço de / Preço por** — quando há promoção, os dois valores. Sem promoção, só `Preço por`.
- **Qtd base / Unid. base** — a quantidade convertida para kg, L ou unidade.
- **Preço por unid. base** — `Preço por ÷ Qtd base`. **É esta coluna que serve para comparar**,
  não a coluna de preço: uma cartela de 20 ovos a R$ 14,99 parece mais barata que uma de 30 a
  R$ 18,99, mas sai mais cara por ovo.
- **Confiança da leitura** — ver abaixo.

## Confiança da leitura

Todo preço foi lido de uma foto. Nenhum valor foi estimado, completado ou buscado em
outra fonte. A coluna registra o quanto a leitura é segura:

| Valor | Significado | Linhas |
|---|---|---|
| `Alta` | Etiqueta nítida, produto e preço legíveis sem dúvida. | 40 |
| `Média` | Preço legível, mas algo secundário ficou incerto (gramatura, marca, ou a loja foi inferida pelo formato da etiqueta). | 26 |
| `Baixa` | Etiqueta pequena, distante ou parcialmente cortada. Conferir antes de usar. | 31 |
| `VERIFICAR` | Leitura ambígua não resolvida. O campo de preço fica vazio de propósito. | 2 |

### Pendências marcadas como VERIFICAR

- **Tambaqui sem espinha congelado (Carrefour)** — três fotos do mesmo cartaz manuscrito
  mostram `DE 35,99 POR 3?,99`. O segundo dígito lê-se como 1 ou 7. Se for 37,99 a promoção
  seria mais cara que o preço original, a menos que o preço riscado seja 55,99. Não preenchido.
- **Brócolis ninja (Carrefour)** — embalagens de peso variável, etiquetas de R$ 6,40 a
  R$ 11,52. Sem o peso impresso não dá para calcular R$/kg.

## Cuidado ao subir o CSV para o Google Sheets

Este CSV usa **ponto como separador decimal** (`0.165`), que é o padrão para arquivos de dados.
O Google Sheets em português importa o ponto como **separador de milhar**, então `0.165` vira
`165` e `0.2089` vira `2089`. Isso corrompe silenciosamente qualquer valor com três casas
decimais — não aparece erro, só números errados.

Antes de importar no Sheets, converta os decimais para vírgula. O arquivo já subiu ao Drive
nesse formato; se for refazer, use:

```python
# nas colunas numéricas (índices 7, 8, 10, 12, 13), troque o ponto por vírgula
valor.replace('.', ',')
```

## Como adicionar uma coleta nova

1. Acrescente as linhas no fim de `catalogo.csv`, com a data nova na coluna `Data`.
2. Escreva o nome do produto **igual ao da coleta anterior** — é isso que permite comparar
   o mesmo item entre datas e entre lojas.
3. Regenere o XLSX a partir do CSV, ou edite os dois.

Manter o histórico na mesma tabela (em vez de um arquivo por data) é o que faz o filtro por
data e a comparação temporal funcionarem sem nenhum trabalho extra.

## Limites desta coleta

- As três lojas foram fotografadas em seções diferentes, então **só 4 produtos aparecem em
  mais de uma loja**. A aba `Comparação` do XLSX lista esses quatro.
- Cerca de 25 das 92 fotos não renderam preço (fachadas, corredores, painéis institucionais,
  prateleiras com etiqueta ilegível).
- Cerca de 20 etiquetas tinham preço visível mas nome de produto ilegível. Não foram incluídas:
  preço sem produto não compara com nada.
