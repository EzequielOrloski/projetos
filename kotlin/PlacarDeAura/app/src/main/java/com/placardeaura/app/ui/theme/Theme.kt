package com.placardeaura.app.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Typography
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

// Identidade visual: roxo/rosa vibrante, energético, combinando com o clima
// "meme de Gen Z" do app — evitando o roxo apagado padrão do Material 3.
private val AuraPurple = Color(0xFF6C4DFF)
private val AuraPink = Color(0xFFFF5C8D)
private val AuraGold = Color(0xFFFFC24B)
private val AuraBackgroundLight = Color(0xFFFAFAFF)
private val AuraSurfaceLight = Color(0xFFFFFFFF)
private val AuraOnLight = Color(0xFF1E1B2E)
private val AuraBackgroundDark = Color(0xFF15121F)
private val AuraSurfaceDark = Color(0xFF1E1B2E)
private val AuraOnDark = Color(0xFFF2F0FA)

private val LightColors = lightColorScheme(
    primary = AuraPurple,
    onPrimary = Color.White,
    secondary = AuraPink,
    onSecondary = Color.White,
    tertiary = AuraGold,
    background = AuraBackgroundLight,
    onBackground = AuraOnLight,
    surface = AuraSurfaceLight,
    onSurface = AuraOnLight
)

private val DarkColors = darkColorScheme(
    primary = AuraPurple,
    onPrimary = Color.White,
    secondary = AuraPink,
    onSecondary = Color.White,
    tertiary = AuraGold,
    background = AuraBackgroundDark,
    onBackground = AuraOnDark,
    surface = AuraSurfaceDark,
    onSurface = AuraOnDark
)

// Usa a fonte padrão do sistema (sem arquivos de fonte customizados, zero risco
// de asset faltando), mas com peso e tracking próprios pra dar personalidade.
private val AuraTypography = Typography(
    headlineSmall = TextStyle(fontWeight = FontWeight.Black, fontSize = 28.sp, letterSpacing = (-0.5).sp),
    titleLarge = TextStyle(fontWeight = FontWeight.ExtraBold, fontSize = 22.sp, letterSpacing = (-0.2).sp),
    titleMedium = TextStyle(fontWeight = FontWeight.Bold, fontSize = 17.sp),
    labelLarge = TextStyle(fontWeight = FontWeight.SemiBold, fontSize = 13.sp, letterSpacing = 0.4.sp),
    bodyMedium = TextStyle(fontWeight = FontWeight.Normal, fontSize = 15.sp, lineHeight = 20.sp)
)

@Composable
fun PlacarDeAuraTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit
) {
    val colorScheme = if (darkTheme) DarkColors else LightColors
    MaterialTheme(
        colorScheme = colorScheme,
        typography = AuraTypography,
        content = content
    )
}
