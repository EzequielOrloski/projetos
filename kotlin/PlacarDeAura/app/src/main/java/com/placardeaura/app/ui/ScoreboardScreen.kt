package com.placardeaura.app.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.ArrowBack
import androidx.compose.material.icons.filled.CardGiftcard
import androidx.compose.material.icons.filled.History
import androidx.compose.material.icons.filled.PersonAdd
import androidx.compose.material.icons.filled.Remove
import androidx.compose.material.icons.filled.Share
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.AssistChip
import androidx.compose.material3.Button
import androidx.compose.material3.ElevatedCard
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FloatingActionButton
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.placardeaura.app.AuraViewModel
import com.placardeaura.app.ads.BannerAdView
import com.placardeaura.app.ads.RewardedAdHelper
import com.placardeaura.app.data.AuraReasons
import com.placardeaura.app.data.Player

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ScoreboardScreen(
    groupId: String,
    viewModel: AuraViewModel,
    onHistoryClick: () -> Unit,
    onBack: () -> Unit
) {
    val group by viewModel.groupFlow(groupId).collectAsStateWithLifecycle()
    val leaderboard by viewModel.leaderboardFor(groupId).collectAsStateWithLifecycle()
    var selectedPlayer by remember { mutableStateOf<Player?>(null) }
    var showAddPlayer by remember { mutableStateOf(false) }
    var showShareCard by remember { mutableStateOf(false) }
    val context = LocalContext.current
    val activity = context as? android.app.Activity
    val rewardedAdHelper = remember { RewardedAdHelper(context) }

    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text(group?.name ?: "Placar") },
                navigationIcon = {
                    IconButton(onClick = onBack) { Icon(Icons.Default.ArrowBack, contentDescription = "Voltar") }
                },
                actions = {
                    IconButton(onClick = onHistoryClick) {
                        Icon(Icons.Default.History, contentDescription = "Histórico")
                    }
                    IconButton(onClick = { showShareCard = true }) {
                        Icon(Icons.Default.Share, contentDescription = "Compartilhar")
                    }
                }
            )
        },
        floatingActionButton = {
            FloatingActionButton(onClick = { showAddPlayer = true }) {
                Icon(Icons.Default.PersonAdd, contentDescription = "Adicionar pessoa")
            }
        },
        bottomBar = { BannerAdView() }
    ) { padding ->
        Column(
            modifier = Modifier
                .padding(padding)
                .fillMaxSize()
        ) {
            if (leaderboard.isNotEmpty()) {
                OutlinedButton(
                    onClick = {
                        val underdog = leaderboard.last().first
                        activity?.let { act ->
                            rewardedAdHelper.show(act) {
                                viewModel.registerAura(groupId, underdog.id, 100, "Bônus de anúncio")
                            }
                        }
                    },
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(16.dp, 8.dp)
                ) {
                    Icon(Icons.Default.CardGiftcard, contentDescription = null, modifier = Modifier.size(18.dp))
                    Spacer(Modifier.width(8.dp))
                    Text("Assistir anúncio: +100 de aura pro azarão")
                }
            }

            if (leaderboard.isEmpty()) {
                Column(
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(32.dp),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.Center
                ) {
                    Text("Ninguém no grupo ainda", style = MaterialTheme.typography.titleMedium)
                    Spacer(Modifier.height(8.dp))
                    Text("Toque no + pra adicionar a galera", style = MaterialTheme.typography.bodyMedium)
                }
            } else {
                LazyColumn(
                    contentPadding = PaddingValues(16.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    itemsIndexed(leaderboard, key = { _, pair -> pair.first.id }) { index, pair ->
                        PlayerRankRow(
                            rank = index + 1,
                            player = pair.first,
                            total = pair.second,
                            onClick = { selectedPlayer = pair.first }
                        )
                    }
                }
            }
        }
    }

    selectedPlayer?.let { player ->
        AddAuraSheet(
            player = player,
            onDismiss = { selectedPlayer = null },
            onConfirm = { amount, reason ->
                viewModel.registerAura(groupId, player.id, amount, reason)
                selectedPlayer = null
            }
        )
    }

    if (showAddPlayer) {
        AddPlayerDialog(
            onDismiss = { showAddPlayer = false },
            onConfirm = { name, emoji ->
                viewModel.addPlayer(groupId, name, emoji)
                showAddPlayer = false
            }
        )
    }

    if (showShareCard) {
        ShareCardDialog(
            groupName = group?.name ?: "Placar de Aura",
            leaderboard = leaderboard,
            onDismiss = { showShareCard = false }
        )
    }
}

@Composable
private fun PlayerRankRow(rank: Int, player: Player, total: Int, onClick: () -> Unit) {
    val medalColor = when (rank) {
        1 -> Color(0xFFFFD54F)
        2 -> Color(0xFFB0BEC5)
        3 -> Color(0xFFBF8A5B)
        else -> MaterialTheme.colorScheme.surfaceVariant
    }
    ElevatedCard(onClick = onClick, modifier = Modifier.fillMaxWidth()) {
        Row(
            modifier = Modifier
                .padding(12.dp)
                .fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Box(
                modifier = Modifier
                    .size(36.dp)
                    .clip(CircleShape)
                    .background(medalColor),
                contentAlignment = Alignment.Center
            ) {
                Text("$rank", fontWeight = FontWeight.Bold)
            }
            Spacer(Modifier.width(12.dp))
            Text(player.emoji, style = MaterialTheme.typography.headlineSmall)
            Spacer(Modifier.width(8.dp))
            Text(player.name, style = MaterialTheme.typography.titleMedium, modifier = Modifier.weight(1f))
            Text(
                if (total >= 0) "+$total" else "$total",
                style = MaterialTheme.typography.titleLarge,
                fontWeight = FontWeight.Bold,
                color = if (total >= 0) Color(0xFF2E7D32) else Color(0xFFC62828)
            )
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun AddAuraSheet(player: Player, onDismiss: () -> Unit, onConfirm: (Int, String) -> Unit) {
    val sheetState = rememberModalBottomSheetState()
    var customAmount by remember { mutableStateOf(10) }
    var customReason by remember { mutableStateOf("") }

    ModalBottomSheet(onDismissRequest = onDismiss, sheetState = sheetState) {
        Column(
            modifier = Modifier
                .padding(24.dp)
                .fillMaxWidth()
        ) {
            Text("${player.emoji} ${player.name}", style = MaterialTheme.typography.titleLarge)
            Spacer(Modifier.height(16.dp))

            Text("Motivos positivos", style = MaterialTheme.typography.labelLarge)
            Spacer(Modifier.height(8.dp))
            Row(
                modifier = Modifier.horizontalScroll(rememberScrollState()),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                AuraReasons.positive.forEach { preset ->
                    AssistChip(
                        onClick = { onConfirm(preset.amount, preset.label) },
                        label = { Text("${preset.label} (+${preset.amount})") }
                    )
                }
            }

            Spacer(Modifier.height(12.dp))
            Text("Motivos negativos", style = MaterialTheme.typography.labelLarge)
            Spacer(Modifier.height(8.dp))
            Row(
                modifier = Modifier.horizontalScroll(rememberScrollState()),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                AuraReasons.negative.forEach { preset ->
                    AssistChip(
                        onClick = { onConfirm(preset.amount, preset.label) },
                        label = { Text("${preset.label} (${preset.amount})") }
                    )
                }
            }

            Spacer(Modifier.height(20.dp))
            Text("Ou valor customizado", style = MaterialTheme.typography.labelLarge)
            Spacer(Modifier.height(8.dp))
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.Center,
                modifier = Modifier.fillMaxWidth()
            ) {
                IconButton(onClick = { customAmount -= 5 }) { Icon(Icons.Default.Remove, contentDescription = "Diminuir") }
                Text(
                    if (customAmount >= 0) "+$customAmount" else "$customAmount",
                    style = MaterialTheme.typography.headlineSmall,
                    modifier = Modifier.width(80.dp),
                    textAlign = TextAlign.Center
                )
                IconButton(onClick = { customAmount += 5 }) { Icon(Icons.Default.Add, contentDescription = "Aumentar") }
            }
            OutlinedTextField(
                value = customReason,
                onValueChange = { customReason = it },
                label = { Text("Motivo (opcional)") },
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(top = 8.dp)
            )
            Spacer(Modifier.height(16.dp))
            Button(
                onClick = { onConfirm(customAmount, customReason.ifBlank { "Sem motivo declarado" }) },
                modifier = Modifier.fillMaxWidth()
            ) { Text("Confirmar") }
            Spacer(Modifier.height(24.dp))
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun AddPlayerDialog(onDismiss: () -> Unit, onConfirm: (String, String) -> Unit) {
    var name by remember { mutableStateOf("") }
    var emoji by remember { mutableStateOf(AuraReasons.emojis.first()) }

    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text("Adicionar pessoa") },
        text = {
            Column {
                OutlinedTextField(
                    value = name,
                    onValueChange = { name = it },
                    label = { Text("Nome") },
                    singleLine = true
                )
                Spacer(Modifier.height(12.dp))
                Text("Emoji", style = MaterialTheme.typography.labelMedium)
                Spacer(Modifier.height(4.dp))
                Row(
                    modifier = Modifier.horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    AuraReasons.emojis.forEach { e ->
                        FilterChip(
                            selected = emoji == e,
                            onClick = { emoji = e },
                            label = { Text(e) }
                        )
                    }
                }
            }
        },
        confirmButton = {
            TextButton(onClick = { onConfirm(name, emoji) }, enabled = name.isNotBlank()) { Text("Adicionar") }
        },
        dismissButton = {
            TextButton(onClick = onDismiss) { Text("Cancelar") }
        }
    )
}
