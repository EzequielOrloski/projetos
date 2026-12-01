# T-Shirt Store

App Android (Kotlin + Jetpack Compose) recriando a tela de produto da imagem enviada: lateral de variantes rolável e botões que "puxam" a camisa pro centro com uma animação de mola.

## O que foi construído

- **Lateral rolável** (`LazyColumn`) com as 4 variantes de cor, cada uma tocável pra trocar a camisa em exibição.
- **Dois botões redondos** (esquerda/direita) que avançam pra variante anterior/próxima. A cada troca — seja pelos botões ou tocando direto na lateral — a camisa nova "nasce" exatamente na posição e no tamanho da miniatura de origem (a posição real na tela é capturada via `onGloballyPositioned`, não é um valor chutado), e uma animação de mola (`spring`) a leva de volta pro centro, crescendo até o tamanho normal. Reproduz o trajeto mostrado na segunda imagem enviada (miniatura pequena → centro, aumentando de tamanho).
- Seletor de tamanho (Xl/2xl/3xl/4xl), descrição e preço dinâmicos por variante.
- "Buy Now" e "Add to Cart" já respondem ao toque (mostram uma confirmação na tela) — sem carrinho/checkout de verdade, já que isso não foi pedido.

## Decisões que tomei ao recriar o design

- **Não uso fotos reais de camiseta.** Sem elas à disposição aqui, desenhei a camisa como uma ilustração vetorial simples (silhueta + cabide, via `Canvas`). Isso também tem a vantagem de a mesma ilustração escalar perfeitamente da miniatura da lateral até a imagem grande central, sem precisar de vários tamanhos de asset.
- **Corrigi um pequeno descompasso da referência**: a miniatura rotulada "Black Plain T-shirt" aparecia rosa/magenta na imagem original — aqui cada nome já bate com a cor real.
- **Preço com `₦`** (Naira) — o símbolo na imagem original não renderizou direito ("#15,000"), e o estilo da tela é bem característico de e-commerce nigeriano. Fácil de trocar se não for essa a moeda pretendida — é só editar `formatPrice()` em `ProductDetailScreen.kt`.
- Segui a paleta preto/branco minimalista exatamente como está na imagem, sem inventar cores novas.

## Contexto importante (igual no Placar de Aura)

Não consigo compilar isso aqui — sem Android SDK/emulador no meu ambiente. Usei só APIs estáveis do Compose (nada experimental além do de sempre, tipo `TopAppBar`). Os mesmos dois pontos de atenção da vez passada continuam valendo:

1. **Versões das bibliotecas** podem receber sugestão de upgrade do Android Studio ao abrir — pode aceitar.
2. **Gradle Wrapper** sem o binário (`gradlew`, `gradlew.bat`, `gradle-wrapper.jar`) — o Android Studio deve configurar automaticamente ao abrir a pasta.

## Como rodar

1. Android Studio → **Open** → selecione a pasta `TeeStore`.
2. Deixe o Gradle Sync rodar (aceite upgrades sugeridos).
3. Rode num emulador ou aparelho físico.

## Ideias pra evoluir

- Trocar a ilustração vetorial por fotos reais dos produtos (ex.: com Coil pra carregar de uma URL)
- Arrastar a camisa com o dedo (gesto de arrastar) além dos botões, usando a mesma `Animatable` já implementada
- Tela de carrinho/checkout de verdade
- Catálogo com mais produtos, não só variantes de cor de uma T-shirt
