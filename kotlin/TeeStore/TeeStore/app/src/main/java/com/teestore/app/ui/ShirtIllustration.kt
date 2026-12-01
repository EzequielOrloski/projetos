package com.teestore.app.ui

import androidx.compose.foundation.Canvas
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.unit.dp

/**
 * Silhueta simples de camiseta, desenhada com um único Path em coordenadas
 * fracionárias (proporcionais ao tamanho do Canvas) — funciona em qualquer
 * tamanho, do ícone pequeno da lateral até a imagem grande central.
 */
@Composable
fun ShirtSilhouette(color: Color, modifier: Modifier = Modifier) {
    Canvas(modifier = modifier) {
        val w = size.width
        val h = size.height

        val body = Path().apply {
            moveTo(0.33f * w, 0.12f * h)
            quadraticBezierTo(0.50f * w, 0.24f * h, 0.67f * w, 0.12f * h)
            lineTo(0.90f * w, 0.22f * h)
            lineTo(0.76f * w, 0.40f * h)
            lineTo(0.72f * w, 0.92f * h)
            lineTo(0.28f * w, 0.92f * h)
            lineTo(0.24f * w, 0.40f * h)
            lineTo(0.10f * w, 0.22f * h)
            close()
        }
        drawPath(path = body, color = color)
        drawPath(path = body, color = Color.White.copy(alpha = 0.12f), style = Stroke(width = 2.dp.toPx()))

        val collar = Path().apply {
            moveTo(0.40f * w, 0.135f * h)
            quadraticBezierTo(0.50f * w, 0.19f * h, 0.60f * w, 0.135f * h)
        }
        drawPath(path = collar, color = Color.Black.copy(alpha = 0.2f), style = Stroke(width = 2.dp.toPx()))
    }
}

/** Cabide de madeira simples, também desenhado à mão — completa a cena da referência. */
@Composable
fun HangerIcon(modifier: Modifier = Modifier, color: Color = Color(0xFFB08968)) {
    Canvas(modifier = modifier) {
        val w = size.width
        val h = size.height
        drawCircle(color = color, radius = h * 0.14f, center = Offset(w / 2f, h * 0.18f))
        val arms = Path().apply {
            moveTo(w / 2f, h * 0.30f)
            lineTo(w * 0.12f, h * 0.95f)
            moveTo(w / 2f, h * 0.30f)
            lineTo(w * 0.88f, h * 0.95f)
        }
        drawPath(path = arms, color = color, style = Stroke(width = h * 0.07f, cap = StrokeCap.Round))
    }
}
