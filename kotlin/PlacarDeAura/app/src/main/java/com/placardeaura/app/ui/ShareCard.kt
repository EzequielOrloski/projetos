package com.placardeaura.app.ui

import android.content.Context
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.RectF
import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Share
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.compose.ui.window.Dialog
import androidx.core.content.FileProvider
import com.placardeaura.app.data.Player
import java.io.File
import java.io.FileOutputStream

@Composable
fun ShareCardDialog(groupName: String, leaderboard: List<Pair<Player, Int>>, onDismiss: () -> Unit) {
    val context = LocalContext.current
    val bitmap = remember(leaderboard) { generateShareCard(groupName, leaderboard) }

    Dialog(onDismissRequest = onDismiss) {
        Card(shape = RoundedCornerShape(24.dp)) {
            Column(modifier = Modifier.padding(16.dp), horizontalAlignment = Alignment.CenterHorizontally) {
                Image(
                    bitmap = bitmap.asImageBitmap(),
                    contentDescription = "Card do placar",
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(16.dp))
                )
                Spacer(Modifier.height(16.dp))
                Button(
                    onClick = {
                        shareBitmap(context, bitmap)
                        onDismiss()
                    },
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Icon(Icons.Default.Share, contentDescription = null)
                    Spacer(Modifier.width(8.dp))
                    Text("Compartilhar")
                }
            }
        }
    }
}

/**
 * Desenha o card manualmente com Canvas/Paint (APIs antigas e 100% estáveis do
 * Android) em vez de capturar um Composable — evita depender de APIs mais novas
 * de captura de bitmap que eu não consigo validar por compilação aqui.
 */
private fun generateShareCard(groupName: String, leaderboard: List<Pair<Player, Int>>): Bitmap {
    val width = 1080
    val height = 1350
    val bitmap = Bitmap.createBitmap(width, height, Bitmap.Config.ARGB_8888)
    val canvas = Canvas(bitmap)

    val bgPaint = Paint().apply { color = Color.parseColor("#6C4DFF") }
    canvas.drawRect(0f, 0f, width.toFloat(), height.toFloat(), bgPaint)

    val titlePaint = Paint().apply {
        color = Color.WHITE
        textSize = 64f
        isFakeBoldText = true
        isAntiAlias = true
        textAlign = Paint.Align.CENTER
    }
    canvas.drawText("⚡ Placar de Aura", width / 2f, 140f, titlePaint)

    val subtitlePaint = Paint(titlePaint).apply {
        textSize = 40f
        isFakeBoldText = false
        alpha = 210
    }
    canvas.drawText(groupName, width / 2f, 205f, subtitlePaint)

    var y = 320f
    val rankLabels = listOf("🥇", "🥈", "🥉")
    leaderboard.take(8).forEachIndexed { index, pair ->
        val player = pair.first
        val total = pair.second

        val rowPaint = Paint().apply { color = Color.argb(45, 255, 255, 255) }
        canvas.drawRoundRect(RectF(60f, y, width - 60f, y + 130f), 32f, 32f, rowPaint)

        val rankPaint = Paint().apply {
            color = Color.WHITE
            textSize = 50f
            isAntiAlias = true
            textAlign = Paint.Align.LEFT
        }
        val rankLabel = rankLabels.getOrElse(index) { "${index + 1}º" }
        canvas.drawText(rankLabel, 90f, y + 85f, rankPaint)

        val namePaint = Paint().apply {
            color = Color.WHITE
            textSize = 44f
            isFakeBoldText = true
            isAntiAlias = true
            textAlign = Paint.Align.LEFT
        }
        canvas.drawText("${player.emoji} ${player.name}", 210f, y + 82f, namePaint)

        val totalPaint = Paint().apply {
            color = if (total >= 0) Color.parseColor("#B9FBC0") else Color.parseColor("#FFCDD2")
            textSize = 48f
            isFakeBoldText = true
            isAntiAlias = true
            textAlign = Paint.Align.RIGHT
        }
        val totalText = if (total >= 0) "+$total" else "$total"
        canvas.drawText(totalText, width - 90f, y + 82f, totalPaint)

        y += 150f
    }

    val footerPaint = Paint().apply {
        color = Color.argb(190, 255, 255, 255)
        textSize = 30f
        isAntiAlias = true
        textAlign = Paint.Align.CENTER
    }
    canvas.drawText("Feito no app Placar de Aura", width / 2f, height - 60f, footerPaint)

    return bitmap
}

private fun shareBitmap(context: Context, bitmap: Bitmap) {
    val folder = File(context.cacheDir, "shared_cards").apply { mkdirs() }
    val file = File(folder, "placar_${System.currentTimeMillis()}.png")
    FileOutputStream(file).use { out -> bitmap.compress(Bitmap.CompressFormat.PNG, 100, out) }
    val uri = FileProvider.getUriForFile(context, "${context.packageName}.fileprovider", file)
    val intent = Intent(Intent.ACTION_SEND).apply {
        type = "image/png"
        putExtra(Intent.EXTRA_STREAM, uri)
        addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
    }
    context.startActivity(Intent.createChooser(intent, "Compartilhar placar de aura"))
}
