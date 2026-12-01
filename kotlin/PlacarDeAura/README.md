# Placar de Aura

App Android (Kotlin + Jetpack Compose) pra registrar e disputar "pontos de aura" com a galera, ao vivo, num único celular.

## O que já funciona

- Criar vários grupos (ex.: "Rolê de sábado", "Firma")
- Adicionar pessoas a um grupo com nome + emoji
- Registrar aura com motivos prontos (positivos e negativos) ou valor customizado
- Placar ao vivo, ordenado do maior pro menor, com destaque de medalha pro top 3
- Histórico completo de eventos por grupo, com tempo relativo ("há 5 min")
- Gerar e compartilhar um card de imagem com o placar (WhatsApp, Instagram, etc.)
- Anúncios AdMob: banner fixo, e um botão de anúncio recompensado que dá +100 de aura bônus pro último colocado ("azarão")
- Tudo salvo localmente no aparelho (arquivo JSON), sem servidor, sem conta, sem login

## O que NÃO está aqui (ainda)

- **Sincronização entre celulares diferentes.** Hoje o app é "um celular por vez, passado de mão em mão" — que é como a brincadeira já acontece na prática (a galera reunida, uma pessoa registrando). Uma v2 com Firebase resolveria o cenário de cada amigo usando o próprio aparelho.
- **Anúncio intersticial entre telas.** Deixei só o banner + o recompensado pra não irritar o usuário logo de cara. Dá pra adicionar um intersticial depois de cada compartilhamento, por exemplo.
- **Ícone final do app.** Troquei por um placeholder roxo simples — veja a seção "antes de publicar".

## Antes de abrir: contexto importante

Escrevi todo esse código sem conseguir compilar — meu ambiente aqui não tem Android SDK nem emulador. Usei só APIs estáveis e bem estabelecidas, evitando de propósito as mais novas/arriscadas (por exemplo, o card de compartilhamento é desenhado com `Canvas`/`Paint` clássico em vez da API mais recente de captura de Composable). Ainda assim, a validação real é o Gradle Sync do Android Studio. Os pontos com mais chance de precisar de ajuste:

1. **Versões das bibliotecas** (Compose BOM, AGP, Kotlin, Navigation, AdMob etc.) — usei as mais recentes que eu conhecia até o início de 2026. O Android Studio provavelmente vai sugerir versões mais novas assim que você abrir o projeto — pode aceitar a atualização sem medo.
2. **Gradle Wrapper.** Não incluí os arquivos binários (`gradlew`, `gradlew.bat`, `gradle-wrapper.jar`) porque não consigo baixá-los aqui. O Android Studio costuma detectar isso e oferecer pra configurar automaticamente ao abrir a pasta; se não oferecer, com o Gradle instalado localmente rode `gradle wrapper` dentro da pasta do projeto.

## Como rodar

1. Abra o Android Studio (versão Ladybug ou mais recente) → **Open** → selecione a pasta `PlacarDeAura`.
2. Deixe o Gradle Sync rodar. Se aparecer sugestão de upgrade de versão (AGP, Kotlin, Compose), aceite.
3. Rode num emulador ou aparelho físico (▶️ Run).

## Antes de publicar

- **Troque os IDs de teste do AdMob pelos seus.** Estão em dois lugares:
  - `app/src/main/AndroidManifest.xml` → `com.google.android.gms.ads.APPLICATION_ID`
  - `app/src/main/java/com/placardeaura/app/ads/AdManager.kt` → `TEST_BANNER_ID`, `TEST_INTERSTITIAL_ID`, `TEST_REWARDED_ID`

  Crie uma conta grátis em admob.google.com pra gerar os seus.
- **Ícone do app**: hoje é um placeholder roxo simples com um raio branco. No Android Studio, botão direito em `res` → **New** → **Image Asset** pra gerar um de verdade a partir de uma imagem ou emoji.
- **Política de privacidade**: obrigatória pra publicar qualquer app com anúncios na Play Store. Como o app não coleta nem envia nenhum dado pra fora do aparelho (tudo fica local), a política pode ser bem simples — me avise se quiser que eu redija uma.
- **Conta de desenvolvedor no Google Play Console**: taxa única de US$25 pra registrar.
- **Nome do pacote**: hoje é `com.placardeaura.app` — troque se quiser algo mais seu (Android Studio tem um refactor pra isso: botão direito no pacote → Refactor → Rename).

## Ideias pra próxima versão

- Sincronizar um grupo entre vários celulares (cada amigo com o próprio aparelho) via Firebase
- Notificação quando alguém ganha/perde muita aura de uma vez
- Widget de tela inicial mostrando o líder do grupo ativo
- Temas/cores desbloqueáveis pro card de compartilhamento via anúncio recompensado
- Emblemas por sequências (ex.: 3 dias seguidos com aura positiva)
